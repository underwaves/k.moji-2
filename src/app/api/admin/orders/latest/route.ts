import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { appOrders } from "@/db/schema";
import { getAdminSession } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await getDb();
  const [latest] = await db
    .select({
      id: appOrders.id,
      orderCode: appOrders.orderCode,
      productName: appOrders.productName,
      planLabel: appOrders.planLabel,
      customerName: appOrders.customerName,
      totalPrice: appOrders.totalPrice,
      createdAt: appOrders.createdAt,
    })
    .from(appOrders)
    .orderBy(desc(appOrders.id))
    .limit(1);

  const pendingRows = await db
    .select({ id: appOrders.id })
    .from(appOrders)
    .where(eq(appOrders.status, "pending"));

  return NextResponse.json({
    latestId: latest?.id ?? 0,
    latestOrder: latest ?? null,
    pendingCount: pendingRows.length,
  });
}
