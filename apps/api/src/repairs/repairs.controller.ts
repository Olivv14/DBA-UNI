import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards, Request } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { AuthGuard } from "@nestjs/passport";
import { RepairStatus } from "@zenbytes/db";
import { RepairsService } from "./repairs.service";

@ApiTags("repairs")
@Controller("repairs")
@UseGuards(AuthGuard("jwt"))
@ApiBearerAuth()
export class RepairsController {
  constructor(private repairs: RepairsService) {}

  @Get()
  list(@Query("tab") tab?: string) {
    return this.repairs.list(tab);
  }

  @Get(":id")
  getById(@Param("id") id: string) {
    return this.repairs.getById(id);
  }

  @Post()
  create(@Body() body: { deviceName: string; issueDescription: string; customerId?: string; technicianId?: string; priority?: string }) {
    return this.repairs.create(body);
  }

  @Patch(":id/status")
  updateStatus(@Param("id") id: string, @Body() body: { status: RepairStatus }, @Request() req: { user: { id: string } }) {
    return this.repairs.updateStatus(id, body.status, req.user.id);
  }

  @Post(":id/notes")
  addNote(@Param("id") id: string, @Body() body: { content: string; author: string; isCustomerFacing?: boolean }) {
    return this.repairs.addNote(id, body.content, body.author, body.isCustomerFacing);
  }
}
