import { Body, Controller, Get, Post, Query, UseGuards, Request } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { AuthGuard } from "@nestjs/passport";
import { InventoryService } from "./inventory.service";

@ApiTags("inventory")
@Controller("inventory")
@UseGuards(AuthGuard("jwt"))
@ApiBearerAuth()
export class InventoryController {
  constructor(private inventory: InventoryService) {}

  @Get()
  list(@Query() query: Record<string, string>) {
    return this.inventory.list({
      page: Number(query.page) || 1,
      limit: Number(query.limit) || 20,
      search: query.search,
      categoryId: query.categoryId,
      brandId: query.brandId,
      stockStatus: query.stockStatus,
    });
  }

  @Get("movements")
  movements(@Query("productId") productId?: string) {
    return this.inventory.movements(productId);
  }

  @Get("transfers")
  transfers() {
    return this.inventory.transfers();
  }

  @Post("transfers")
  createTransfer(@Body() body: { productId: string; fromWarehouseId: string; toWarehouseId: string; quantity: number }) {
    return this.inventory.createTransfer(body);
  }

  @Post("receive")
  receive(@Body() body: { productId: string; warehouseId: string; binId?: string; quantity: number }, @Request() req: { user: { id: string } }) {
    return this.inventory.receiveStock({ ...body, userId: req.user.id });
  }

  @Get("meta/categories")
  categories() {
    return this.inventory.categories();
  }

  @Get("meta/brands")
  brands() {
    return this.inventory.brands();
  }

  @Get("meta/warehouses")
  warehouses() {
    return this.inventory.warehouses();
  }
}
