import { Controller, Get, Param, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { AuthGuard } from "@nestjs/passport";
import { ProductsService } from "./products.service";

@ApiTags("products")
@Controller("products")
@UseGuards(AuthGuard("jwt"))
@ApiBearerAuth()
export class ProductsController {
  constructor(private products: ProductsService) {}

  @Get(":id")
  getById(@Param("id") id: string) {
    return this.products.getById(id);
  }
}
