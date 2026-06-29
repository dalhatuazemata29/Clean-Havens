import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-ink-900/10 bg-ink-900 text-sand-100">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-heaven-500 text-white">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M12 2.5c2.8 3.2 5.5 5.6 5.5 9.2A5.5 5.5 0 0 1 12 17.2a5.5 5.5 0 0 1-5.5-5.5C6.5 8.1 9.2 5.7 12 2.5Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="font-serif text-xl font-semibold text-white">
                Clean Havens
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-sand-100/70">
              Hospital-grade sanitation for every household. Trusted by over
              12,000 homes for a cleaner, healthier life.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-sand-100/60">
              <span className="inline-flex h-2 w-2 rounded-full bg-heaven-400" />
              Available 7 days a week · 8am–8pm
            </div>
            <div className="mt-4 space-y-1.5 text-xs text-sand-100/65">
              <p className="flex items-center gap-2">
                <svg className="h-3.5 w-3.5 text-heaven-400" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.7 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <a href="tel:08137417788" className="hover:text-heaven-300">08137417788</a>
              </p>
              <p className="flex items-center gap-2">
                <svg className="h-3.5 w-3.5 text-heaven-400" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <a href="mailto:cleanhaven.ng.ltd@gmail.com" className="hover:text-heaven-300">cleanhaven.ng.ltd@gmail.com</a>
              </p>
            </div>
          </div>

          <FooterCol
            title="Services"
            links={[
              { href: "/shop?category=Deep+Cleaning", label: "Deep Cleaning" },
              {
                href: "/shop?category=Bathroom+%26+Sanitation",
                label: "Bathroom & Sanitation",
              },
              { href: "/shop?category=Kitchen+Care", label: "Kitchen Care" },
              {
                href: "/shop?category=Floors+%26+Carpets",
                label: "Floors & Carpets",
              },
            ]}
          />
          <FooterCol
            title="Company"
            links={[
              { href: "/#how-it-works", label: "How It Works" },
              { href: "/#guarantee", label: "Our Guarantee" },
              { href: "/shop", label: "Book a Service" },
              { href: "/#reviews", label: "Reviews" },
            ]}
          />

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Stay fresh
            </h4>
            <p className="mt-4 text-sm text-sand-100/70">
              Seasonal sanitation tips and member-only offers.
            </p>
            <form className="mt-4 flex gap-2">
              <input
                type="email"
                placeholder="you@home.com"
                className="h-11 w-full rounded-full border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-sand-100/40 focus:border-heaven-400 focus:outline-none"
              />
              <button
                type="button"
                className="h-11 shrink-0 rounded-full bg-heaven-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-heaven-400"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-sand-100/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Clean Havens. All rights reserved.</p>
          <p>Eco-certified · Insured & bonded · 100% satisfaction guarantee</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-sm text-sand-100/70 transition-colors hover:text-heaven-300"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
