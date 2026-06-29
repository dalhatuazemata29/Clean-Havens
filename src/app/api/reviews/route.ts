import { db } from "@/db";
import { products, reviews } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { productId, author, location, rating, title, review } = body ?? {};

    if (
      typeof productId !== "number" ||
      typeof author !== "string" ||
      typeof title !== "string" ||
      typeof review !== "string" ||
      !author.trim() ||
      !title.trim() ||
      !review.trim()
    ) {
      return Response.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 },
      );
    }

    const r = Math.min(5, Math.max(1, Math.round(Number(rating) || 5)));

    const existingProduct = await db
      .select({ id: products.id })
      .from(products)
      .where(eq(products.id, productId))
      .limit(1);
    if (existingProduct.length === 0) {
      return Response.json(
        { ok: false, error: "Product not found." },
        { status: 404 },
      );
    }

    const [inserted] = await db
      .insert(reviews)
      .values({
        productId,
        author: author.trim().slice(0, 80),
        location: (typeof location === "string" ? location.trim() : "").slice(
          0,
          80,
        ) || "Verified customer",
        rating: r,
        title: title.trim().slice(0, 120),
        body: review.trim().slice(0, 1000),
        verified: false,
      })
      .returning();

    // Recompute aggregate rating + count.
    const agg = await db
      .select({
        count: sql<number>`cast(count(*) as int)`,
        avg: sql<number>`coalesce(avg(${reviews.rating}), 0)`,
      })
      .from(reviews)
      .where(eq(reviews.productId, productId));
    const { count, avg } = agg[0];
    await db
      .update(products)
      .set({ reviewCount: count, rating: Math.round(Number(avg) * 10) / 10 })
      .where(eq(products.id, productId));

    return Response.json({ ok: true, review: inserted });
  } catch (err) {
    return Response.json(
      { ok: false, error: err instanceof Error ? err.message : "failed" },
      { status: 500 },
    );
  }
}
