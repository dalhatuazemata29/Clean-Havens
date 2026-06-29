import { db } from "@/db";
import { products, reviews, type Product, type Review } from "@/db/schema";
import { asc, desc, eq, inArray, sql } from "drizzle-orm";

export async function getAllProducts(): Promise<Product[]> {
  return db.select().from(products).orderBy(desc(products.popularity));
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return db
    .select()
    .from(products)
    .where(eq(products.featured, true))
    .orderBy(desc(products.popularity));
}

export async function getProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  const rows = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);
  return rows[0];
}

export async function getReviewsForProduct(
  productId: number,
): Promise<Review[]> {
  return db
    .select()
    .from(reviews)
    .where(eq(reviews.productId, productId))
    .orderBy(desc(reviews.createdAt));
}

export async function getRelatedProducts(
  category: string,
  excludeSlug: string,
): Promise<Product[]> {
  const rows = await db
    .select()
    .from(products)
    .where(eq(products.category, category))
    .orderBy(desc(products.popularity))
    .limit(4);
  return rows.filter((p) => p.slug !== excludeSlug).slice(0, 3);
}

export async function getProductsBySlugs(slugs: string[]): Promise<Product[]> {
  if (slugs.length === 0) return [];
  return db.select().from(products).where(inArray(products.slug, slugs));
}

export async function getCategoryCounts(): Promise<
  { category: string; count: number }[]
> {
  const rows = await db
    .select({
      category: products.category,
      count: sql<number>`cast(count(*) as int)`,
    })
    .from(products)
    .groupBy(products.category)
    .orderBy(asc(products.category));
  return rows;
}
