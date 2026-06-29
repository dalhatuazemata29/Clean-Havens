"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/db/schema";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";
import { Stars } from "./stars";

const badgeStyles: Record<string, string> = {
  Bestseller: "bg-amber-400 text-ink-900",
  Popular: "bg-heaven-600 text-white",
  New: "bg-ink-900 text-white",
  Eco: "bg-heaven-100 text-heaven-800",
};

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_1px_3px_rgba(13,31,28,0.06)] ring-1 ring-ink-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(13,31,28,0.3)]">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-ink-900/5"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          {product.badge ? (
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide shadow-sm ${
                badgeStyles[product.badge] ?? "bg-ink-900 text-white"
              }`}
            >
              {product.badge}
            </span>
          ) : (
            <span />
          )}
          {product.compareAtPrice && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-heaven-700 shadow-sm backdrop-blur">
              Save {formatPrice(product.compareAtPrice - product.price)}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-heaven-700">
          {product.category}
        </p>
        <Link href={`/product/${product.slug}`}>
          <h3 className="mt-1.5 font-serif text-lg font-semibold leading-snug text-ink-900 transition-colors group-hover:text-heaven-700">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1.5 line-clamp-2 text-sm text-ink-900/55">
          {product.tagline}
        </p>

        <div className="mt-3 flex items-center gap-2">
          <Stars rating={product.rating} size="sm" />
          <span className="text-xs text-ink-900/50">
            {product.rating.toFixed(1)} ({product.reviewCount})
          </span>
        </div>

        <div className="mt-4 flex items-end justify-between gap-3 pt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-xl font-semibold">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-sm text-ink-900/35 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
          <button
            onClick={() =>
              addItem({
                slug: product.slug,
                name: product.name,
                price: product.price,
                image: product.images[0],
                duration: product.duration,
              })
            }
            className="flex h-10 w-10 items-center justify-center rounded-full bg-heaven-600 text-white transition-all hover:bg-heaven-700 active:scale-90"
            aria-label={`Add ${product.name} to cart`}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M12 5v14M5 12h14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}
