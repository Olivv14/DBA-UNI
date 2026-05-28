import { Injectable } from "@nestjs/common";
import { Prisma, InventoryMovementType } from "@zenbytes/db";
import { PrismaService } from "../prisma/prisma.service";
import { logActivity } from "../common/activity.util";

@Injectable()
export class InventoryService {
  constructor(private prisma: PrismaService) {}

  async list(params: { page?: number; limit?: number; search?: string; categoryId?: string; brandId?: string; stockStatus?: string }) {
    const page = params.page ?? 1;
    const limit = params.limit ?? 20;
    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {};
    if (params.search) {
      where.OR = [
        { name: { contains: params.search, mode: "insensitive" } },
        { sku: { contains: params.search, mode: "insensitive" } },
      ];
    }
    if (params.categoryId) where.categoryId = params.categoryId;
    if (params.brandId) where.brandId = params.brandId;

    const [items, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        skip,
        take: limit,
        include: {
          images: { where: { isPrimary: true }, take: 1 },
          category: true,
          brand: true,
          stock: { include: { warehouse: true, bin: true } },
          serialUnits: { take: 1 },
        },
        orderBy: { name: "asc" },
      }),
      this.prisma.product.count({ where }),
    ]);

    const enriched = items.map((p) => {
      const qty = p.stock.reduce((s, st) => s + st.quantity, 0);
      const primaryStock = p.stock[0];
      let stockStatus: "healthy" | "warning" | "critical" = "healthy";
      if (qty <= p.lowStockThreshold) stockStatus = qty <= 2 ? "critical" : "warning";
      return {
        id: p.id,
        sku: p.sku,
        name: p.name,
        imageUrl: p.images[0]?.url ?? null,
        totalStock: qty,
        stockStatus,
        warehouse: primaryStock?.warehouse?.name,
        bin: primaryStock?.bin?.code,
        lowStockThreshold: p.lowStockThreshold,
        imeiStatus: p.serialUnits[0]?.imeiStatus ?? null,
        category: p.category?.name,
        brand: p.brand?.name,
      };
    });

    let filtered = enriched;
    if (params.stockStatus === "low") filtered = enriched.filter((i) => i.stockStatus !== "healthy");
    if (params.stockStatus === "critical") filtered = enriched.filter((i) => i.stockStatus === "critical");

    return { items: filtered, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async receiveStock(data: { productId: string; warehouseId: string; binId?: string; quantity: number; userId?: string }) {
    const existing = await this.prisma.productStock.findFirst({
      where: { productId: data.productId, warehouseId: data.warehouseId, binId: data.binId ?? null },
    });
    const stock = existing
      ? await this.prisma.productStock.update({
          where: { id: existing.id },
          data: { quantity: { increment: data.quantity } },
        })
      : await this.prisma.productStock.create({
          data: { productId: data.productId, warehouseId: data.warehouseId, binId: data.binId, quantity: data.quantity },
        });
    await this.prisma.inventoryMovement.create({
      data: {
        productId: data.productId,
        warehouseId: data.warehouseId,
        type: InventoryMovementType.RECEIVE,
        quantity: data.quantity,
        performedById: data.userId,
      },
    });
    await logActivity(this.prisma, { userId: data.userId, action: "RECEIVE", entityType: "Product", entityId: data.productId });
    return stock;
  }

  async movements(productId?: string) {
    return this.prisma.inventoryMovement.findMany({
      where: productId ? { productId } : undefined,
      include: { product: { select: { sku: true, name: true } }, warehouse: true },
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  }

  async transfers() {
    return this.prisma.stockTransfer.findMany({
      include: { fromWarehouse: true, toWarehouse: true },
      orderBy: { createdAt: "desc" },
    });
  }

  async createTransfer(data: { productId: string; fromWarehouseId: string; toWarehouseId: string; quantity: number }) {
    return this.prisma.stockTransfer.create({ data });
  }

  async categories() {
    return this.prisma.category.findMany({ orderBy: { name: "asc" } });
  }

  async brands() {
    return this.prisma.brand.findMany({ orderBy: { name: "asc" } });
  }

  async warehouses() {
    return this.prisma.warehouse.findMany({ include: { bins: true } });
  }
}
