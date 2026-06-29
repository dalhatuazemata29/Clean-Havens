import Image from "next/image";
import Link from "next/link";
import { getFeaturedProducts, getCategoryCounts } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { Stars } from "@/components/stars";

export const dynamic = "force-dynamic";

const COLLECTIONS = [
  {
    category: "Deep Cleaning",
    blurb: "Whole-home transformations",
    image:
      "https://images.pexels.com/photos/6195275/pexels-photo-6195275.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  },
  {
    category: "Bathroom & Sanitation",
    blurb: "Spa-grade disinfection",
    image:
      "https://images.pexels.com/photos/4098762/pexels-photo-4098762.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  },
  {
    category: "Kitchen Care",
    blurb: "Degrease & sanitize",
    image:
      "https://images.pexels.com/photos/5591908/pexels-photo-5591908.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  },
  {
    category: "Eco & Specialty",
    blurb: "Plant-based & allergy-safe",
    image:
      "https://images.pexels.com/photos/6612168/pexels-photo-6612168.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  },
];

const STEPS = [
  {
    title: "Choose your service",
    body: "Browse curated sanitation services with transparent, upfront pricing. No quotes, no surprises.",
    icon: (
      <path d="M4 7h16M4 12h10M4 17h7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    ),
  },
  {
    title: "Pick a time",
    body: "Schedule for any day that suits you — 7 days a week, 8am to 8pm. Flexible and free to reschedule.",
    icon: (
      <>
        <rect x="3.5" y="5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3.5 9h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "We make it heavenly",
    body: "Our vetted, insured specialists arrive on time and leave your home spotless, sanitized, and fresh.",
    icon: (
      <path d="M5 12.5l4 4 10-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
];

const TRUST = [
  { value: "12,400+", label: "Homes sanitized" },
  { value: "4.9/5", label: "Average rating" },
  { value: "99.9%", label: "Germs eliminated" },
  { value: "100%", label: "Satisfaction guarantee" },
];

export default async function HomePage() {
  const [featured, counts] = await Promise.all([
    getFeaturedProducts(),
    getCategoryCounts(),
  ]);
  const countMap = new Map(counts.map((c) => [c.category, c.count]));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.pexels.com/photos/8146213/pexels-photo-8146213.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920"
            alt="A bright, immaculately clean modern home interior"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sand-50 via-sand-50/92 to-sand-50/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-sand-50 via-transparent to-transparent" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-32">
          <div className="max-w-2xl">
            <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-heaven-600/20 bg-white/70 px-4 py-1.5 text-xs font-semibold text-heaven-700 backdrop-blur">
              <span className="inline-flex h-2 w-2 rounded-full bg-heaven-500" />
              Hospital-grade home sanitation, on demand
            </span>
            <h1 className="animate-fade-up delay-1 mt-6 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink-900 sm:text-6xl lg:text-7xl">
              A home that feels{" "}
              <span className="text-heaven-600">heavenly</span> clean.
            </h1>
            <p className="animate-fade-up delay-2 mt-6 max-w-xl text-lg leading-relaxed text-ink-900/65">
              Clean Havens brings premium, eco-certified sanitation to every
              household. Book trusted specialists in minutes and reclaim a
              fresher, healthier home.
            </p>
            <div className="animate-fade-up delay-3 mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/shop"
                className="flex h-13 items-center rounded-full bg-heaven-600 px-8 text-sm font-semibold text-white shadow-lg shadow-heaven-600/25 transition-all hover:scale-[1.03] hover:bg-heaven-700"
              >
                Book a service
              </Link>
              <Link
                href="#how-it-works"
                className="flex h-13 items-center rounded-full border border-ink-900/15 bg-white/60 px-8 text-sm font-semibold text-ink-900 backdrop-blur transition-colors hover:bg-white"
              >
                How it works
              </Link>
            </div>
            <div className="animate-fade-up delay-4 mt-9 flex items-center gap-4">
              <Stars rating={4.9} size="md" />
              <p className="text-sm text-ink-900/60">
                <span className="font-semibold text-ink-900">4.9/5</span> from
                12,400+ delighted homeowners
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-ink-900/5 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {TRUST.map((t) => (
            <div key={t.label} className="text-center">
              <p className="font-serif text-3xl font-semibold text-heaven-700">
                {t.value}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-ink-900/50">
                {t.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Collections */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-heaven-700">
              Featured collections
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
              Care for every corner
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-sm font-semibold text-heaven-700 hover:text-heaven-800"
          >
            View all services →
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((c) => (
            <Link
              key={c.category}
              href={`/shop?category=${encodeURIComponent(c.category)}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-3xl"
            >
              <Image
                src={c.image}
                alt={c.category}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xs font-medium text-heaven-300">{c.blurb}</p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-white">
                  {c.category}
                </h3>
                <p className="mt-1 text-xs text-white/60">
                  {countMap.get(c.category) ?? 0} services
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-heaven-700">
              Most loved
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
              Our signature services
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-ink-900/60">
              Hand-picked favorites trusted by thousands of households — booked
              in minutes, delivered immaculately.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.slice(0, 6).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-heaven-700">
            How it works
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
            A spotless home in three steps
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <div
              key={step.title}
              className="relative rounded-3xl bg-white p-8 ring-1 ring-ink-900/5"
            >
              <span className="absolute right-6 top-6 font-serif text-5xl font-semibold text-heaven-100">
                {i + 1}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-heaven-600 text-white">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
                  {step.icon}
                </svg>
              </span>
              <h3 className="mt-5 font-serif text-xl font-semibold">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-900/60">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Guarantee banner */}
      <section id="guarantee" className="scroll-mt-24 px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink-900 px-6 py-14 text-center sm:px-12">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-heaven-500 text-white">
            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 3l7 3v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3Z" stroke="currentColor" strokeWidth="1.6" />
              <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h2 className="mt-6 font-serif text-3xl font-semibold text-white sm:text-4xl">
            The Clean Havens Guarantee
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sand-100/70">
            Every service is backed by our 100% satisfaction promise. If any
            area isn&apos;t perfect, we&apos;ll re-clean it free within 48 hours
            — no questions asked. Insured, bonded, and eco-certified.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-flex h-13 items-center rounded-full bg-heaven-500 px-8 text-sm font-semibold text-white transition-colors hover:bg-heaven-400"
          >
            Book with confidence
          </Link>
        </div>
      </section>
    </>
  );
}
