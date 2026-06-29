import { db } from "@/db";
import { products, reviews } from "@/db/schema";
import { PRODUCTS, REVIEWS } from "@/lib/seed-data";
import { eq, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

async function seed() {
  const existing = await db.select({ id: products.id }).from(products).limit(1);
  if (existing.length > 0) {
    return { seeded: false, message: "Catalog already seeded." };
  }

  const insertedProducts = await db
    .insert(products)
    .values(
      PRODUCTS.map((p) => ({
        slug: p.slug,
        name: p.name,
        tagline: p.tagline,
        category: p.category,
        description: p.description,
        price: p.price,
        compareAtPrice: p.compareAtPrice ?? null,
        duration: p.duration,
        badge: p.badge ?? null,
        featured: p.featured,
        popularity: p.popularity,
        rating: p.rating,
        reviewCount: 0,
        features: p.features,
        images: p.images,
      })),
    )
    .returning({ id: products.id, slug: products.slug });

  const slugToId = new Map(insertedProducts.map((p) => [p.slug, p.id]));

  const reviewValues = REVIEWS.map((r) => ({
    productId: slugToId.get(r.slug)!,
    author: r.author,
    location: r.location,
    rating: r.rating,
    title: r.title,
    body: r.body,
    verified: true,
  })).filter((r) => r.productId);

  if (reviewValues.length > 0) {
    await db.insert(reviews).values(reviewValues);
  }

  // Update each product's review count and average rating from inserted reviews.
  for (const p of insertedProducts) {
    const agg = await db
      .select({
        count: sql<number>`cast(count(*) as int)`,
        avg: sql<number>`coalesce(avg(${reviews.rating}), 0)`,
      })
      .from(reviews)
      .where(eq(reviews.productId, p.id));
    const { count, avg } = agg[0];
    if (count > 0) {
      await db
        .update(products)
        .set({
          reviewCount: count,
          rating: Math.round(Number(avg) * 10) / 10,
        })
        .where(eq(products.id, p.id));
    }
  }

  return {
    seeded: true,
    products: insertedProducts.length,
    reviews: reviewValues.length,
  };
}

export async function GET() {
  try {
    const result = await seed();
    return Response.json({ ok: true, ...result });
  } catch (err) {
    return Response.json(
      { ok: false, error: err instanceof Error ? err.message : "seed failed" },
      { status: 500 },
    );
  }
}

export async function POST() {
  return GET();
}
