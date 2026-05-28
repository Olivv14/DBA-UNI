import { Body, Controller, Get, Param, Post, Query, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { AuthGuard } from "@nestjs/passport";
import { SalesService } from "./sales.service";

@ApiTags("sales")
@Controller("sales")
@UseGuards(AuthGuard("jwt"))
@ApiBearerAuth()
export class SalesController {
  constructor(private sales: SalesService) {}

  @Get("metrics")
  metrics(@Query("from") from?: string, @Query("to") to?: string) {
    return this.sales.metrics(from, to);
  }

  @Get()
  list(@Query() query: Record<string, string>) {
    return this.sales.list({
      page: Number(query.page) || 1,
      limit: Number(query.limit) || 20,
      from: query.from,
      to: query.to,
    });
  }

  @Get(":id")
  getById(@Param("id") id: string) {
    return this.sales.getById(id);
  }

  @Post(":id/refund")
  refund(@Param("id") id: string, @Body() body: { amount: number; reason?: string }) {
    return this.sales.createRefund(id, body.amount, body.reason);
  }
}
