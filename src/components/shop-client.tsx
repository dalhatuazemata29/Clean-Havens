"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Product } from "@/db/schema";
import { ProductCard } from "./product-card";

type SortKey = "popular" | "price-asc" | "price-desc" | "rating";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "popular", label: "Most popular" },
  { key: "rating", label: "Highest rated" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
];

export function ShopClient({
  products,
  categories,
}: {
  products: Product[];
  categories: string[];
}) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "All";

  const [category, setCategory] = useState<string>(
    categories.includes(initialCategory) ? initialCategory : "All",
  );
  const [sort, setSort] = useState<SortKey>("popular");
  const [maxPrice, setMaxPrice] = useState<number>(0); // 0 = no filter
  const [query, setQuery] = useState("");

  const priceCeiling = useMemo(
    () => Math.ceil(Math.max(...products.map((p) => p.price)) / 1000) * 1000,
    [products],
  );

  const filtered = useMemo(() => {
    let list = products.slice();
    if (category !== "All") list = list.filter((p) => p.category === category);
    if (maxPrice > 0) list = list.filter((p) => p.price <= maxPrice);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      );
    }
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => b.popularity - a.popularity);
    }
    return list;
  }, [products, category, sort, maxPrice, query]);

  const allCategories = ["All", ...categories];

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      {/* Sidebar filters */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-3xl bg-white p-6 ring-1 ring-ink-900/5">
          <div className="relative">
            <svg
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-900/30"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
            >
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
              <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services"
              className="h-11 w-full rounded-full border border-ink-900/10 bg-sand-50 pl-9 pr-4 text-sm focus:border-heaven-400 focus:outline-none"
            />
          </div>

          <h3 className="mt-7 text-xs font-semibold uppercase tracking-wider text-ink-900/50">
            Category
          </h3>
          <div className="mt-3 flex flex-col gap-1">
            {allCategories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                  category === c
                    ? "bg-heaven-600 font-semibold text-white"
                    : "text-ink-900/70 hover:bg-heaven-50"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <h3 className="mt-7 text-xs font-semibold uppercase tracking-wider text-ink-900/50">
            Max price
          </h3>
          <div className="mt-3">
            <input
              type="range"
              min={0}
              max={priceCeiling}
              step={1000}
              value={maxPrice || priceCeiling}
              onChange={(e) => {
                const v = Number(e.target.value);
                setMaxPrice(v >= priceCeiling ? 0 : v);
              }}
              className="w-full accent-heaven-600"
            />
            <div className="mt-1 flex justify-between text-xs text-ink-900/50">
              <span>Any</span>
              <span className="font-semibold text-ink-900">
                {maxPrice > 0
                  ? `Up to $${(maxPrice / 100).toFixed(0)}`
                  : `Up to $${(priceCeiling / 100).toFixed(0)}+`}
              </span>
            </div>
          </div>

          {(category !== "All" || maxPrice > 0 || query) && (
            <button
              onClick={() => {
                setCategory("All");
                setMaxPrice(0);
                setQuery("");
              }}
              className="mt-6 w-full rounded-full border border-ink-900/15 py-2.5 text-sm font-medium text-ink-900/70 hover:bg-sand-50"
            >
              Clear filters
            </button>
          )}
        </div>
      </aside>

      {/* Results */}
      <div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-900/55">
            <span className="font-semibold text-ink-900">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "service" : "services"}
            {category !== "All" && (
              <>
                {" "}
                in <span className="font-medium">{category}</span>
              </>
            )}
          </p>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-ink-900/55">Sort by</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="h-10 rounded-full border border-ink-900/10 bg-white pl-4 pr-9 text-sm font-medium focus:border-heaven-400 focus:outline-none"
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-12 rounded-3xl bg-white p-16 text-center ring-1 ring-ink-900/5">
            <p className="font-serif text-xl">No services match your filters</p>
            <p className="mt-2 text-sm text-ink-900/55">
              Try widening your price range or clearing filters.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
