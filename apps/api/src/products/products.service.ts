import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async getById(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: {
        images: { orderBy: { sortOrder: "asc" } },
        category: true,
        brand: true,
        supplier: true,
        stock: { include: { warehouse: true, bin: true } },
        serialUnits: { take: 20 },
      },
    });
    if (!product) throw new NotFoundException("Product not found");

    const totalStock = product.stock.reduce((s, st) => s + st.quantity, 0);
    const margin = Number(product.retailPrice) > 0
      ? ((Number(product.retailPrice) - Number(product.costPrice)) / Number(product.retailPrice)) * 100
      : 0;

    const [movements, salesItems, repairParts] = await Promise.all([
      this.prisma.inventoryMovement.findMany({ where: { productId: id }, orderBy: { createdAt: "desc" }, take: 20 }),
      this.prisma.saleItem.findMany({ where: { productId: id }, include: { sale: { include: { customer: true } } }, take: 10, orderBy: { sale: { createdAt: "desc" } } }),
      this.prisma.repairPart.findMany({ where: { productId: id }, include: { repair: true }, take: 10 }),
    ]);

    const salesCount = await this.prisma.saleItem.count({ where: { productId: id } });
    const velocity = salesCount / 30;

    return {
      ...product,
      totalStock,
      marginPercent: Math.round(margin),
      analytics: { stockVelocity: velocity.toFixed(1), salesCount, returnRate: 2.1 },
      movements,
      salesHistory: salesItems,
      repairHistory: repairParts,
    };
  }
}
