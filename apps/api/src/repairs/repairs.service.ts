import { Injectable, NotFoundException } from "@nestjs/common";
import { RepairStatus } from "@zenbytes/db";
import { PrismaService } from "../prisma/prisma.service";
import { logActivity } from "../common/activity.util";

@Injectable()
export class RepairsService {
  constructor(private prisma: PrismaService) {}

  async list(tab?: string) {
    const statusMap: Record<string, RepairStatus[]> = {
      "in-progress": [RepairStatus.RECEIVED, RepairStatus.DIAGNOSING, RepairStatus.REPAIRING],
      "awaiting-parts": [RepairStatus.WAITING_PARTS],
      "quality-check": [RepairStatus.TESTING],
      ready: [RepairStatus.READY],
    };
    const where = tab && statusMap[tab] ? { status: { in: statusMap[tab] } } : {};

    const repairs = await this.prisma.repair.findMany({
      where,
      include: {
        technician: { include: { user: true } },
        parts: { include: { product: true } },
        customer: true,
      },
      orderBy: { updatedAt: "desc" },
    });

    const techLoads = await this.prisma.repair.groupBy({
      by: ["technicianId"],
      where: { status: { notIn: [RepairStatus.DELIVERED] } },
      _count: true,
    });
    const loadMap = Object.fromEntries(techLoads.map((t) => [t.technicianId, t._count]));

    return repairs.map((r) => ({
      id: r.id,
      ticketNumber: r.ticketNumber,
      deviceName: r.deviceName,
      issueDescription: r.issueDescription,
      status: r.status,
      priority: r.priority,
      progressPercent: r.progressPercent,
      technician: r.technician
        ? { name: r.technician.user.name, initials: r.technician.user.name.split(" ").map((n) => n[0]).join(""), color: r.technician.avatarColor, activeCount: loadMap[r.technicianId!] ?? 0 }
        : null,
      partsOutOfStock: r.parts.some((p) => p.isOutOfStock),
      slaDueAt: r.slaDueAt,
    }));
  }

  async getById(id: string) {
    const repair = await this.prisma.repair.findUnique({
      where: { id },
      include: {
        technician: { include: { user: true } },
        customer: true,
        parts: { include: { product: true } },
        notes: { orderBy: { createdAt: "desc" } },
        images: true,
        statusHistory: { orderBy: { createdAt: "asc" } },
      },
    });
    if (!repair) throw new NotFoundException("Repair not found");
    return repair;
  }

  async updateStatus(id: string, status: RepairStatus, userId?: string) {
    const repair = await this.prisma.repair.update({
      where: { id },
      data: {
        status,
        statusHistory: { create: { status } },
      },
    });
    await logActivity(this.prisma, { userId, action: "STATUS_CHANGE", entityType: "Repair", entityId: id, metadata: { status } });
    return repair;
  }

  async addNote(id: string, content: string, author: string, isCustomerFacing = false) {
    return this.prisma.repairNote.create({ data: { repairId: id, content, author, isCustomerFacing } });
  }

  async create(data: { deviceName: string; issueDescription: string; customerId?: string; technicianId?: string; priority?: string }) {
    const count = await this.prisma.repair.count();
    return this.prisma.repair.create({
      data: {
        ticketNumber: `TKT-${8920 + count}`,
        deviceName: data.deviceName,
        issueDescription: data.issueDescription,
        customerId: data.customerId,
        technicianId: data.technicianId,
        priority: (data.priority as "NORMAL" | "URGENT") ?? "NORMAL",
        statusHistory: { create: { status: RepairStatus.RECEIVED } },
      },
    });
  }
}
