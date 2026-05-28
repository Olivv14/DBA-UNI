import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PrismaModule } from "./prisma/prisma.module";
import { AuthModule } from "./auth/auth.module";
import { InventoryModule } from "./inventory/inventory.module";
import { ProductsModule } from "./products/products.module";
import { RepairsModule } from "./repairs/repairs.module";
import { SalesModule } from "./sales/sales.module";
import { SuppliersModule } from "./suppliers/suppliers.module";
import { EmployeesModule } from "./employees/employees.module";
import { DashboardModule } from "./dashboard/dashboard.module";
import { FinancialsModule } from "./financials/financials.module";
import { EventsModule } from "./events/events.module";

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET ?? "zenbytes-dev-secret",
      signOptions: { expiresIn: "8h" },
    }),
    PrismaModule,
    AuthModule,
    InventoryModule,
    ProductsModule,
    RepairsModule,
    SalesModule,
    SuppliersModule,
    EmployeesModule,
    DashboardModule,
    FinancialsModule,
    EventsModule,
  ],
})
export class AppModule {}
