import { Controller, Get, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { AuthGuard } from "@nestjs/passport";
import { FinancialsService } from "./financials.service";

@ApiTags("financials")
@Controller("financials")
@UseGuards(AuthGuard("jwt"))
@ApiBearerAuth()
export class FinancialsController {
  constructor(private financials: FinancialsService) {}

  @Get()
  analytics() {
    return this.financials.analytics();
  }
}
