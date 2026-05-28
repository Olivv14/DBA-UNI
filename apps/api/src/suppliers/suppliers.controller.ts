import { Controller, Get, Param, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { AuthGuard } from "@nestjs/passport";
import { SuppliersService } from "./suppliers.service";

@ApiTags("suppliers")
@Controller("suppliers")
@UseGuards(AuthGuard("jwt"))
@ApiBearerAuth()
export class SuppliersController {
  constructor(private suppliers: SuppliersService) {}

  @Get()
  list() {
    return this.suppliers.list();
  }

  @Get("purchase-orders")
  purchaseOrders() {
    return this.suppliers.purchaseOrders();
  }

  @Get(":id")
  getById(@Param("id") id: string) {
    return this.suppliers.getById(id);
  }
}
