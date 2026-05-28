import { Injectable } from "@nestjs/common";
import { RepairStatus } from "@zenbytes/db";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async overview() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [salesToday, lowStock, repairBottlenecks, delayedShipments, recentSales, movements, repairs, activity] =
      await Promise.all([
        this.prisma.sale.aggregate({
          where: { createdAt: { gte: today } },
          _sum: { totalAmount: true, netProfit: true },
        }),
        this.prisma.product.findMany({
          include: { stock: true },
        }),
        this.prisma.repair.count({ where: { status: RepairStatus.WAITING_PARTS } }),
        this.prisma.shipment.count({ where: { isDelayed: true } }),
        this.prisma.sale.findMany({
          take: 8,
          orderBy: { createdAt: "desc" },
          include: { customer: true },
        }),
        this.prisma.inventoryMovement.findMany({
          where: { createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } },
          include: { product: true },
          take: 10,
        }),
        this.prisma.repair.findMany({
          where: { status: { not: RepairStatus.DELIVERED } },
          include: { technician: { include: { user: true } } },
          take: 5,
        }),
        this.prisma.activityLog.findMany({ orderBy: { createdAt: "desc" }, take: 10, include: { user: true } }),
      ]);

    const lowStockAlerts = lowStock
      .map((p) => ({
        id: p.id,
        name: p.name,
        sku: p.sku,
        qty: p.stock.reduce((s, st) => s + st.quantity, 0),
        threshold: p.lowStockThreshold,
      }))
      .filter((p) => p.qty <= p.threshold);

    const techUtil = await this.prisma.repair.groupBy({
      by: ["technicianId"],
      where: { status: { notIn: [RepairStatus.DELIVERED] } },
      _count: true,
    });

    const revenueTrend = await this.prisma.sale.findMany({
      where: { createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } },
      select: { createdAt: true, totalAmount: true },
    });

    return {
      revenueToday: Number(salesToday._sum.totalAmount ?? 0),
      profitToday: Number(salesToday._sum.netProfit ?? 0),
      lowStockAlerts,
      repairBottlenecks,
      delayedShipments,
      liveSalesFeed: recentSales,
      warehouseMovements: movements,
      activeRepairs: repairs,
      technicianUtilization: techUtil,
      revenueTrend: revenueTrend.map((s) => ({ date: s.createdAt, amount: Number(s.totalAmount) })),
      employeeActivity: activity,
      forecastNextMonth: Number(salesToday._sum.totalAmount ?? 0) * 22,
    };
  }
}
