"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-context";

const NAV = [
  { href: "/shop", label: "All Services" },
  { href: "/shop?category=Deep+Cleaning", label: "Deep Cleaning" },
  { href: "/shop?category=Eco+%26+Specialty", label: "Eco & Specialty" },
  { href: "/#how-it-works", label: "How It Works" },
];

export function SiteHeader() {
  const { count, openCart, hydrated } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-sand-50/90 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-heaven-600 text-white shadow-sm transition-transform group-hover:scale-105">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M12 2.5c2.8 3.2 5.5 5.6 5.5 9.2A5.5 5.5 0 0 1 12 17.2a5.5 5.5 0 0 1-5.5-5.5C6.5 8.1 9.2 5.7 12 2.5Z"
                fill="currentColor"
                opacity="0.95"
              />
              <path
                d="M12 21.5c3.6 0 6.5-1.3 6.5-2.9S15.6 15.7 12 15.7s-6.5 1.3-6.5 2.9S8.4 21.5 12 21.5Z"
                fill="currentColor"
                opacity="0.45"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl font-semibold tracking-tight text-ink-900">
              Clean Havens
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-heaven-700">
              Home Sanitation
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-900/70 transition-colors hover:text-heaven-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={openCart}
            className="relative flex h-11 items-center gap-2 rounded-full bg-ink-900 px-4 text-sm font-medium text-white transition-transform hover:scale-[1.03] active:scale-95"
            aria-label="Open cart"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M6 7h12l-1 11.5a2 2 0 0 1-2 1.8H9a2 2 0 0 1-2-1.8L6 7Z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M9 7a3 3 0 0 1 6 0"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
            <span className="hidden sm:inline">Cart</span>
            {hydrated && count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-heaven-400 px-1 text-[11px] font-bold text-ink-900">
                {count}
              </span>
            )}
          </button>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-900/10 text-ink-900 lg:hidden"
            aria-label="Toggle menu"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d={menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="animate-fade-in border-t border-ink-900/5 bg-sand-50 lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-base font-medium text-ink-900/80 hover:bg-heaven-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
