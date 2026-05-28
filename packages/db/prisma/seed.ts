import { config } from "dotenv";
import { resolve } from "path";

config({ path: resolve(__dirname, "../.env") });
config({ path: resolve(__dirname, "../../../.env") });

import { PrismaClient, UserRole, RepairStatus, RepairPriority, PaymentMethod, PaymentStatus, SaleStatus, PurchaseOrderStatus, ShipmentStatus, InventoryMovementType, ImeiScanStatus } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  await prisma.activityLog.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.savedFilter.deleteMany();
  await prisma.refund.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.saleItem.deleteMany();
  await prisma.sale.deleteMany();
  await prisma.repairImage.deleteMany();
  await prisma.repairNote.deleteMany();
  await prisma.repairPart.deleteMany();
  await prisma.repairStatusHistory.deleteMany();
  await prisma.repair.deleteMany();
  await prisma.shipment.deleteMany();
  await prisma.purchaseOrderLine.deleteMany();
  await prisma.purchaseOrder.deleteMany();
  await prisma.inventoryMovement.deleteMany();
  await prisma.stockTransfer.deleteMany();
  await prisma.serialUnit.deleteMany();
  await prisma.productStock.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.shift.deleteMany();
  await prisma.employee.deleteMany();
  await prisma.user.deleteMany();
  await prisma.warehouseBin.deleteMany();
  await prisma.warehouse.deleteMany();
  await prisma.supplier.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.category.deleteMany();
  await prisma.brand.deleteMany();

  const passwordHash = await bcrypt.hash("admin123", 10);

  const admin = await prisma.user.create({
    data: { email: "admin@zenbytes.com", passwordHash, name: "Admin User", role: UserRole.ADMIN },
  });
  const manager = await prisma.user.create({
    data: { email: "manager@zenbytes.com", passwordHash, name: "Morgan Lee", role: UserRole.MANAGER },
  });
  const tech1User = await prisma.user.create({
    data: { email: "alex@zenbytes.com", passwordHash, name: "Alex W.", role: UserRole.TECHNICIAN },
  });
  const tech2User = await prisma.user.create({
    data: { email: "sarah@zenbytes.com", passwordHash, name: "Sarah M.", role: UserRole.SALES },
  });
  const salesUser = await prisma.user.create({
    data: { email: "john@zenbytes.com", passwordHash, name: "John D.", role: UserRole.SALES },
  });

  const empAdmin = await prisma.employee.create({ data: { userId: admin.id, title: "Operations Director", department: "Executive", avatarColor: "#2e66ff" } });
  const empAlex = await prisma.employee.create({ data: { userId: tech1User.id, title: "Senior Technician", department: "Repairs", avatarColor: "#2e66ff" } });
  const empSarah = await prisma.employee.create({ data: { userId: tech2User.id, title: "Lead Technician", department: "Repairs", avatarColor: "#00a572" } });
  const empJohn = await prisma.employee.create({ data: { userId: salesUser.id, title: "Sales Associate", department: "Sales", avatarColor: "#373942" } });

  const whA = await prisma.warehouse.create({ data: { name: "Warehouse A", code: "WH-A", address: "1200 Industrial Blvd" } });
  const whB = await prisma.warehouse.create({ data: { name: "Warehouse B", code: "WH-B", address: "450 Commerce Park" } });
  const binA = await prisma.warehouseBin.create({ data: { warehouseId: whA.id, code: "A-12-04" } });
  const binC = await prisma.warehouseBin.create({ data: { warehouseId: whA.id, code: "C-05-01" } });
  const binM = await prisma.warehouseBin.create({ data: { warehouseId: whB.id, code: "M-02-11" } });

  const catPhone = await prisma.category.create({ data: { name: "Smartphones" } });
  const catLaptop = await prisma.category.create({ data: { name: "Laptops" } });
  const brandApple = await prisma.brand.create({ data: { name: "Apple" } });
  const brandSamsung = await prisma.brand.create({ data: { name: "Samsung" } });
  const brandLenovo = await prisma.brand.create({ data: { name: "Lenovo" } });
  const brandDell = await prisma.brand.create({ data: { name: "Dell" } });
  const brandAsus = await prisma.brand.create({ data: { name: "ASUS" } });

  const supplier1 = await prisma.supplier.create({
    data: { name: "TechDistro Global", code: "TDG", email: "orders@techdistro.com", score: 92, contractEndsAt: new Date("2026-12-31") },
  });
  const supplier2 = await prisma.supplier.create({
    data: { name: "MobileParts Direct", code: "MPD", email: "supply@mobileparts.com", score: 78, contractEndsAt: new Date("2025-08-15") },
  });

  const products = [
    { sku: "AP-I15PM-512-TGT", name: "Apple iPhone 15 Pro Max 512GB Titanium", categoryId: catPhone.id, brandId: brandApple.id, cost: 1099, retail: 1399, stock: 45, wh: whA.id, bin: binA.id, img: "/products/placeholder.svg", low: 10 },
    { sku: "AP-MBPM4-16-SLV", name: "Apple MacBook Pro M4 Max 16-inch", categoryId: catLaptop.id, brandId: brandApple.id, cost: 2899, retail: 3499, stock: 12, wh: whB.id, bin: binM.id, img: "/products/placeholder.svg", low: 5, imei: "PENDING" as const },
    { sku: "SM-S25U-512-BLK", name: "Samsung Galaxy S25 Ultra 512GB Phantom Black", categoryId: catPhone.id, brandId: brandSamsung.id, cost: 899, retail: 1199, stock: 4, wh: whA.id, bin: binC.id, img: "/products/placeholder.svg", low: 8 },
    { sku: "LN-X1C-32-512", name: "Lenovo ThinkPad X1 Carbon Gen 12", categoryId: catLaptop.id, brandId: brandLenovo.id, cost: 1299, retail: 1699, stock: 18, wh: whA.id, bin: binA.id, img: "/products/placeholder.svg", low: 6 },
    { sku: "DL-XPS15-OLED", name: "Dell XPS 15 OLED", categoryId: catLaptop.id, brandId: brandDell.id, cost: 1499, retail: 1899, stock: 9, wh: whB.id, bin: binM.id, img: "/products/placeholder.svg", low: 5 },
    { sku: "AS-ROG-G16", name: "ASUS ROG Zephyrus G16", categoryId: catLaptop.id, brandId: brandAsus.id, cost: 1799, retail: 2199, stock: 7, wh: whB.id, bin: binM.id, img: "/products/placeholder.svg", low: 4 },
  ];

  const createdProducts = [];
  for (const p of products) {
    const product = await prisma.product.create({
      data: {
        sku: p.sku,
        name: p.name,
        categoryId: p.categoryId,
        brandId: p.brandId,
        supplierId: supplier1.id,
        costPrice: p.cost,
        retailPrice: p.retail,
        lowStockThreshold: p.low,
        images: { create: [{ url: p.img, isPrimary: true }] },
        stock: { create: [{ warehouseId: p.wh, binId: p.bin, quantity: p.stock }] },
      },
    });
    createdProducts.push(product);
    await prisma.inventoryMovement.create({
      data: { productId: product.id, warehouseId: p.wh, type: InventoryMovementType.RECEIVE, quantity: p.stock, reference: "SEED-INIT" },
    });
    if (p.sku.includes("I15") || p.sku.includes("S25")) {
      for (let i = 0; i < Math.min(3, p.stock); i++) {
        await prisma.serialUnit.create({
          data: {
            productId: product.id,
            imei: `35${Math.random().toString().slice(2, 15)}`,
            serialNumber: `SN-${p.sku}-${i}`,
            binId: p.bin,
            imeiStatus: ImeiScanStatus.SCANNED,
          },
        });
      }
    }
  }

  const customers = await Promise.all([
    prisma.customer.create({ data: { name: "Apex Corp", company: "Apex Corp", email: "procurement@apex.com" } }),
    prisma.customer.create({ data: { name: "Sarah Jenkins", email: "sarah.j@email.com" } }),
    prisma.customer.create({ data: { name: "Marcus Lin", email: "marcus.lin@email.com" } }),
    prisma.customer.create({ data: { name: "Walk-in Customer" } }),
    prisma.customer.create({ data: { name: "TechNova Co.", company: "TechNova Co.", email: "ops@technova.com" } }),
  ]);

  const repairs = [
    { ticket: "TKT-8924", device: "MacBook Pro M4", issue: "Logic Board Repair", status: RepairStatus.REPAIRING, tech: empAlex.id, progress: 65, priority: RepairPriority.NORMAL },
    { ticket: "TKT-8921", device: "ThinkPad X1 Carbon", issue: "Screen Replacement", status: RepairStatus.WAITING_PARTS, tech: empSarah.id, progress: 15, priority: RepairPriority.URGENT, oos: true },
    { ticket: "TKT-8919", device: "iPhone 15 Pro", issue: "Battery Swap", status: RepairStatus.DIAGNOSING, tech: empJohn.id, progress: 30, priority: RepairPriority.NORMAL },
  ];

  for (const r of repairs) {
    const repair = await prisma.repair.create({
      data: {
        ticketNumber: r.ticket,
        deviceName: r.device,
        issueDescription: r.issue,
        status: r.status,
        priority: r.priority,
        technicianId: r.tech,
        progressPercent: r.progress,
        slaDueAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        customerId: customers[1].id,
        statusHistory: { create: [{ status: RepairStatus.RECEIVED }, { status: r.status }] },
        notes: { create: [{ author: "System", content: "Ticket created from intake." }] },
      },
    });
    if (r.oos) {
      await prisma.repairPart.create({
        data: { repairId: repair.id, productId: createdProducts[3].id, quantity: 1, isOutOfStock: true },
      });
    }
  }

  const salesData = [
    { num: "SALE-10041", customer: customers[0], items: "10x ThinkPad T14 Gen 3", total: 46400, margin: 32, method: PaymentMethod.WIRE_TRANSFER, profit: 4640 },
    { num: "SALE-10042", customer: customers[1], items: 'MacBook Pro 16" Screen Repair', total: 850, margin: 45, method: PaymentMethod.CREDIT_CARD, profit: 382.5 },
    { num: "SALE-10043", customer: customers[2], items: "Custom PC Build (RTX 4090)", total: 4200, margin: 18, method: PaymentMethod.FINANCING, profit: 756 },
    { num: "SALE-10044", customer: customers[3], items: "Misc. Cables & Peripherals", total: 125.5, margin: 65, method: PaymentMethod.CASH, profit: 81.57 },
    { num: "SALE-10045", customer: customers[4], items: "Enterprise Network Setup", total: 8900, margin: 40, method: PaymentMethod.WIRE_TRANSFER, profit: 3560 },
  ];

  for (let i = 0; i < salesData.length; i++) {
    const s = salesData[i];
    const daysAgo = i;
    const createdAt = new Date();
    createdAt.setDate(createdAt.getDate() - daysAgo);
    createdAt.setHours(9 + i * 2, 41, 0, 0);
    await prisma.sale.create({
      data: {
        saleNumber: s.num,
        customerId: s.customer.id,
        salespersonId: empJohn.id,
        status: SaleStatus.COMPLETED,
        subtotal: s.total,
        taxAmount: s.total * 0.08,
        totalAmount: s.total * 1.08,
        netProfit: s.profit,
        marginPercent: s.margin,
        createdAt,
        items: { create: [{ description: s.items, quantity: 1, unitPrice: s.total, costPrice: s.total * (1 - s.margin / 100) }] },
        payments: { create: [{ method: s.method, status: PaymentStatus.COMPLETED, amount: s.total * 1.08 }] },
        invoice: { create: { number: `INV-${s.num}` } },
      },
    });
  }

  await prisma.purchaseOrder.create({
    data: {
      poNumber: "PO-2024-0892",
      supplierId: supplier1.id,
      status: PurchaseOrderStatus.SHIPPED,
      totalAmount: 45000,
      expectedAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      lines: { create: [{ productId: createdProducts[0].id, quantity: 20, unitCost: 1099 }] },
      shipments: { create: [{ trackingNumber: "1Z999AA10123456784", supplierId: supplier1.id, status: ShipmentStatus.IN_TRANSIT, expectedAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) }] },
    },
  });

  await prisma.purchaseOrder.create({
    data: {
      poNumber: "PO-2024-0887",
      supplierId: supplier2.id,
      status: PurchaseOrderStatus.SHIPPED,
      totalAmount: 3200,
      expectedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      shipments: { create: [{ trackingNumber: "FDX8829102", supplierId: supplier2.id, status: ShipmentStatus.DELAYED, isDelayed: true, expectedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) }] },
    },
  });

  await prisma.shift.createMany({
    data: [
      { employeeId: empAlex.id, startAt: new Date(), endAt: new Date(Date.now() + 8 * 3600000) },
      { employeeId: empSarah.id, startAt: new Date(), endAt: new Date(Date.now() + 8 * 3600000) },
    ],
  });

  await prisma.activityLog.createMany({
    data: [
      { userId: admin.id, action: "LOGIN", entityType: "User", entityId: admin.id },
      { userId: admin.id, action: "VIEW", entityType: "Inventory", metadata: { module: "inventory" } },
      { userId: tech1User.id, action: "UPDATE", entityType: "Repair", metadata: { ticket: "TKT-8924" } },
    ],
  });

  console.log("Seed complete. Login: admin@zenbytes.com / admin123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
