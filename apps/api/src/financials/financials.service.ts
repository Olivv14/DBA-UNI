import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class FinancialsService {
  constructor(private prisma: PrismaService) {}

  async analytics() {
    const sales = await this.prisma.sale.findMany({
      where: { createdAt: { gte: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) } },
      include: { items: { include: { product: { include: { category: true } } } } },
    });

    const totalRevenue = sales.reduce((s, sale) => s + Number(sale.totalAmount), 0);
    const totalProfit = sales.reduce((s, sale) => s + Number(sale.netProfit), 0);
    const repairCosts = await this.prisma.repair.aggregate({ _sum: { actualCost: true } });

    const byCategory: Record<string, number> = {};
    for (const sale of sales) {
      for (const item of sale.items) {
        const cat = item.product?.category?.name ?? "Services";
        byCategory[cat] = (byCategory[cat] ?? 0) + Number(item.unitPrice) * item.quantity;
      }
    }

    const monthly = Array.from({ length: 6 }, (_, i) => {
      const d = new Date();
      d.setMonth(d.getMonth() - (5 - i));
      const monthSales = sales.filter((s) => s.createdAt.getMonth() === d.getMonth());
      return {
        month: d.toLocaleString("default", { month: "short" }),
        revenue: monthSales.reduce((s, sale) => s + Number(sale.totalAmount), 0),
        profit: monthSales.reduce((s, sale) => s + Number(sale.netProfit), 0),
      };
    });

    return {
      cashFlow: { inflow: totalRevenue, outflow: totalRevenue * 0.58, net: totalRevenue * 0.42 },
      revenueForecast: totalRevenue * 1.12,
      totalProfit,
      operationalCosts: totalRevenue * 0.42,
      repairProfitability: totalProfit * 0.18,
      repairCosts: Number(repairCosts._sum.actualCost ?? 0),
      categoryProfitability: Object.entries(byCategory).map(([category, revenue]) => ({ category, revenue, margin: 28 })),
      marginTrend: monthly.map((m) => ({ ...m, margin: m.revenue ? (m.profit / m.revenue) * 100 : 0 })),
      monthlyComparison: monthly,
    };
  }
}
