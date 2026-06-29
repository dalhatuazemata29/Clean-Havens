import { db } from "@/db";
import { orders, type Order } from "@/db/schema";
import { desc, sql } from "drizzle-orm";

export async function getAllOrders(): Promise<Order[]> {
  return db.select().from(orders).orderBy(desc(orders.createdAt));
}

export async function getOrderStats() {
  const rows = await db
    .select({
      count: sql<number>`cast(count(*) as int)`,
      revenue: sql<number>`coalesce(sum(${orders.total}), 0)`,
      today: sql<number>`cast(count(*) filter (where ${orders.createdAt} >= now() - interval '24 hours') as int)`,
    })
    .from(orders);
  const r = rows[0];
  return {
    count: r?.count ?? 0,
    revenue: Number(r?.revenue ?? 0),
    today: r?.today ?? 0,
  };
}
