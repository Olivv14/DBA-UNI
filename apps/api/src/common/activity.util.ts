import { PrismaService } from "../prisma/prisma.service";

export async function logActivity(
  prisma: PrismaService,
  data: { userId?: string; action: string; entityType: string; entityId?: string; metadata?: object }
) {
  await prisma.activityLog.create({ data: { ...data, metadata: data.metadata as never } });
}
