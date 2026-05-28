import { Controller, Get, Param, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { AuthGuard } from "@nestjs/passport";
import { EmployeesService } from "./employees.service";

@ApiTags("employees")
@Controller("employees")
@UseGuards(AuthGuard("jwt"))
@ApiBearerAuth()
export class EmployeesController {
  constructor(private employees: EmployeesService) {}

  @Get()
  list() {
    return this.employees.list();
  }

  @Get("leaderboard")
  leaderboard() {
    return this.employees.leaderboard();
  }

  @Get(":id")
  getById(@Param("id") id: string) {
    return this.employees.getById(id);
  }
}
