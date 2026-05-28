import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class SuppliersService {
  constructor(private prisma: PrismaService) {}

  async list() {
    const suppliers = await this.prisma.supplier.findMany({
      include: {
        _count: { select: { purchaseOrders: true, products: true } },
        shipments: { where: { isDelayed: true }, take: 1 },
      },
      orderBy: { score: "desc" },
    });
    return suppliers.map((s) => ({
      id: s.id,
      name: s.name,
      code: s.code,
      score: s.score,
      email: s.email,
      productCount: s._count.products,
      poCount: s._count.purchaseOrders,
      hasDelay: s.shipments.length > 0,
      contractEndsAt: s.contractEndsAt,
    }));
  }

  async getById(id: string) {
    const supplier = await this.prisma.supplier.findUnique({
      where: { id },
      include: {
        purchaseOrders: { include: { lines: { include: { product: true } }, shipments: true }, orderBy: { createdAt: "desc" } },
        products: { take: 10 },
      },
    });
    if (!supplier) throw new NotFoundException("Supplier not found");
    const onTimeRate = 87;
    return { ...supplier, performance: { onTimeRate, avgLeadDays: 5.2, qualityScore: supplier.score } };
  }

  async purchaseOrders() {
    return this.prisma.purchaseOrder.findMany({
      include: { supplier: true, lines: true, shipments: true },
      orderBy: { createdAt: "desc" },
    });
  }
}
