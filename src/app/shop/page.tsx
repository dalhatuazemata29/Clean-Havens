import { Suspense } from "react";
import { getAllProducts } from "@/lib/products";
import { ShopClient } from "@/components/shop-client";
import { CATEGORIES } from "@/lib/seed-data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "All Services — Clean Havens",
  description:
    "Browse premium home sanitation services with transparent pricing, filters, and sorting.",
};

export default async function ShopPage() {
  const products = await getAllProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-heaven-700">
          The full collection
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          Sanitation services
        </h1>
        <p className="mt-3 text-ink-900/60">
          Transparent, upfront pricing on every service. Filter by category and
          budget, then book your home&apos;s fresh start in minutes.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="py-20 text-center text-ink-900/40">
            Loading services…
          </div>
        }
      >
        <ShopClient products={products} categories={[...CATEGORIES]} />
      </Suspense>
    </div>
  );
}
