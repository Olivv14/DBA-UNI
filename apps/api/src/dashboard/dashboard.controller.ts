import { Controller, Get, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { AuthGuard } from "@nestjs/passport";
import { DashboardService } from "./dashboard.service";

@ApiTags("dashboard")
@Controller("dashboard")
@UseGuards(AuthGuard("jwt"))
@ApiBearerAuth()
export class DashboardController {
  constructor(private dashboard: DashboardService) {}

  @Get()
  overview() {
    return this.dashboard.overview();
  }
}
