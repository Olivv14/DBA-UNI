import { Injectable, NotFoundException } from "@nestjs/common";
import { RepairStatus } from "@zenbytes/db";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class EmployeesService {
  constructor(private prisma: PrismaService) {}

  async list() {
    const employees = await this.prisma.employee.findMany({
      include: { user: true, _count: { select: { repairs: true, sales: true } } },
    });
    return employees.map((e) => ({
      id: e.id,
      name: e.user.name,
      email: e.user.email,
      role: e.user.role,
      title: e.title,
      department: e.department,
      avatarColor: e.avatarColor,
      repairCount: e._count.repairs,
      salesCount: e._count.sales,
    }));
  }

  async getById(id: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id },
      include: {
        user: true,
        shifts: { orderBy: { startAt: "desc" }, take: 10 },
        repairs: { where: { status: { not: RepairStatus.DELIVERED } }, take: 10 },
        sales: { take: 10, orderBy: { createdAt: "desc" }, include: { customer: true } },
      },
    });
    if (!employee) throw new NotFoundException("Employee not found");

    const activity = await this.prisma.activityLog.findMany({
      where: { userId: employee.userId },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    const salesTotal = await this.prisma.sale.aggregate({
      where: { salespersonId: id },
      _sum: { totalAmount: true },
    });

    return {
      ...employee,
      activity,
      stats: {
        activeRepairs: employee.repairs.length,
        salesTotal: Number(salesTotal._sum.totalAmount ?? 0),
        utilization: Math.min(100, employee.repairs.length * 25),
      },
    };
  }

  async leaderboard() {
    const sales = await this.prisma.sale.groupBy({
      by: ["salespersonId"],
      _sum: { totalAmount: true },
      _count: true,
      orderBy: { _sum: { totalAmount: "desc" } },
      take: 5,
    });
    const employees = await this.prisma.employee.findMany({ include: { user: true } });
    const empMap = Object.fromEntries(employees.map((e) => [e.id, e]));
    return sales.map((s) => ({
      employee: empMap[s.salespersonId!],
      total: Number(s._sum.totalAmount),
      count: s._count,
    }));
  }
}
