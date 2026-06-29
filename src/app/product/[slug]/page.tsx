import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getReviewsForProduct,
  getRelatedProducts,
} from "@/lib/products";
import { ProductGallery } from "@/components/product-gallery";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ReviewsSection } from "@/components/reviews-section";
import { Stars } from "@/components/stars";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [reviews, related] = await Promise.all([
    getReviewsForProduct(product.id),
    getRelatedProducts(product.category, product.slug),
  ]);

  const savings = product.compareAtPrice
    ? product.compareAtPrice - product.price
    : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-ink-900/50">
        <Link href="/" className="hover:text-heaven-700">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-heaven-700"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-ink-900/80">{product.name}</span>
      </nav>

      {/* Top section */}
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-14">
        <ProductGallery images={product.images} name={product.name} />

        <div className="lg:py-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-heaven-700">
            {product.category}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-3 text-lg text-ink-900/65">{product.tagline}</p>

          <div className="mt-4 flex items-center gap-3">
            <Stars rating={product.rating} size="md" />
            <a
              href="#reviews"
              className="text-sm text-ink-900/55 hover:text-heaven-700"
            >
              {product.rating.toFixed(1)} · {product.reviewCount} reviews
            </a>
          </div>

          <div className="mt-6 flex items-end gap-3">
            <span className="font-serif text-4xl font-semibold">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="pb-1 text-lg text-ink-900/35 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
            {savings > 0 && (
              <span className="mb-1.5 rounded-full bg-heaven-100 px-3 py-1 text-xs font-bold text-heaven-700">
                Save {formatPrice(savings)}
              </span>
            )}
          </div>

          <div className="mt-3 flex items-center gap-2 text-sm text-ink-900/60">
            <svg className="h-4 w-4 text-heaven-600" viewBox="0 0 24 24" fill="none" aria-hidden>
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
              <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            {product.duration}
          </div>

          <div className="mt-6 rounded-2xl bg-white p-5 ring-1 ring-ink-900/5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-900/50">
              What&apos;s included
            </h3>
            <ul className="mt-3 grid gap-2.5">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-heaven-600" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M5 12.5l4 4 10-10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-ink-900/75">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <AddToCartButton
              item={{
                slug: product.slug,
                name: product.name,
                price: product.price,
                image: product.images[0],
                duration: product.duration,
              }}
              label={`Add to cart · ${formatPrice(product.price)}`}
            />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            {[
              { label: "Insured & bonded", icon: "M12 3l7 3v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3Z" },
              { label: "Eco-certified", icon: "M12 2.5c2.8 3.2 5.5 5.6 5.5 9.2A5.5 5.5 0 0 1 6.5 11.7C6.5 8.1 9.2 5.7 12 2.5Z" },
              { label: "Free rescheduling", icon: "M4 12a8 8 0 1 1 2.3 5.6M4 12v4m0-4h4" },
            ].map((b) => (
              <div
                key={b.label}
                className="rounded-2xl bg-white p-3 ring-1 ring-ink-900/5"
              >
                <svg className="mx-auto h-5 w-5 text-heaven-600" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d={b.icon} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="mt-1.5 text-[11px] font-medium text-ink-900/60">
                  {b.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Description */}
      <section className="mt-16 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          <h2 className="font-serif text-2xl font-semibold">
            About this service
          </h2>
          <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed text-ink-900/70">
            {product.description}
          </p>
        </div>
        <div className="rounded-3xl bg-ink-900 p-7 text-sand-100">
          <h3 className="font-serif text-xl font-semibold text-white">
            Why homeowners choose us
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-sand-100/80">
            {[
              "Vetted, background-checked specialists",
              "Hospital-grade, family-safe products",
              "Transparent pricing — no hidden fees",
              "100% satisfaction or we re-clean free",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2.5">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-heaven-400" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M5 12.5l4 4 10-10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reviews */}
      <div className="mt-16">
        <ReviewsSection
          productId={product.id}
          reviews={reviews}
          rating={product.rating}
          reviewCount={product.reviewCount}
        />
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-serif text-2xl font-semibold">
            You might also like
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.slug}`}
                className="group flex gap-4 rounded-3xl bg-white p-4 ring-1 ring-ink-900/5 transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-ink-900/5">
                  <Image
                    src={p.images[0]}
                    alt={p.name}
                    fill
                    sizes="96px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-heaven-700">
                    {p.category}
                  </p>
                  <h3 className="mt-1 font-serif text-base font-semibold leading-snug group-hover:text-heaven-700">
                    {p.name}
                  </h3>
                  <p className="mt-1.5 font-semibold">{formatPrice(p.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
