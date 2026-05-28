import { WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server } from "socket.io";

@WebSocketGateway({ cors: { origin: "http://localhost:3000" } })
export class EventsGateway {
  @WebSocketServer()
  server!: Server;

  emitSaleCreated(sale: unknown) {
    this.server?.emit("sale:created", sale);
  }

  emitRepairUpdated(repair: unknown) {
    this.server?.emit("repair:updated", repair);
  }

  emitStockAlert(alert: unknown) {
    this.server?.emit("stock:alert", alert);
  }
}
