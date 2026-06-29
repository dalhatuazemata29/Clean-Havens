"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/lib/cart-context";
import { formatPriceDecimal } from "@/lib/format";

const FREE_THRESHOLD = 25000; // free add-on visit credit threshold (cents)

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotal,
    count,
  } = useCart();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeCart]);

  const progress = Math.min(100, Math.round((subtotal / FREE_THRESHOLD) * 100));
  const remaining = Math.max(0, FREE_THRESHOLD - subtotal);

  return (
    <div
      className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-ink-900/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-sand-50 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink-900/10 px-5 py-5">
          <div>
            <h2 className="font-serif text-xl font-semibold">Your cart</h2>
            <p className="text-xs text-ink-900/50">
              {count} {count === 1 ? "service" : "services"} selected
            </p>
          </div>
          <button
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/10 hover:bg-white"
            aria-label="Close cart"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-heaven-100 text-heaven-600">
              <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M6 7h12l-1 11.5a2 2 0 0 1-2 1.8H9a2 2 0 0 1-2-1.8L6 7Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path d="M9 7a3 3 0 0 1 6 0" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </span>
            <div>
              <p className="font-medium">Your cart is sparkling clean</p>
              <p className="mt-1 text-sm text-ink-900/50">
                Add a service to get your home Havens-fresh.
              </p>
            </div>
            <Link
              href="/shop"
              onClick={closeCart}
              className="mt-2 rounded-full bg-heaven-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-heaven-700"
            >
              Browse services
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-ink-900/10 px-5 py-4">
              {remaining > 0 ? (
                <p className="text-xs text-ink-900/60">
                  Spend{" "}
                  <span className="font-semibold text-heaven-700">
                    {formatPriceDecimal(remaining)}
                  </span>{" "}
                  more to unlock a free maintenance add-on visit.
                </p>
              ) : (
                <p className="text-xs font-semibold text-heaven-700">
                  🎉 You&apos;ve unlocked a free maintenance add-on visit!
                </p>
              )}
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink-900/10">
                <div
                  className="h-full rounded-full bg-heaven-500 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-ink-900/5 overflow-y-auto px-5">
              {items.map((item) => (
                <li key={item.slug} className="flex gap-4 py-4">
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={closeCart}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-ink-900/5"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="text-sm font-semibold leading-tight hover:text-heaven-700"
                      >
                        {item.name}
                      </Link>
                      <button
                        onClick={() => removeItem(item.slug)}
                        className="text-ink-900/30 hover:text-red-500"
                        aria-label={`Remove ${item.name}`}
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path
                            d="M6 6l12 12M18 6L6 18"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                      </button>
                    </div>
                    <p className="text-xs text-ink-900/45">{item.duration}</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-full border border-ink-900/15">
                        <button
                          onClick={() =>
                            updateQuantity(item.slug, item.quantity - 1)
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-full text-lg text-ink-900/60 hover:text-ink-900"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.slug, item.quantity + 1)
                          }
                          className="flex h-8 w-8 items-center justify-center rounded-full text-lg text-ink-900/60 hover:text-ink-900"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-semibold">
                        {formatPriceDecimal(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-ink-900/10 bg-white px-5 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-900/60">Subtotal</span>
                <span className="font-serif text-xl font-semibold">
                  {formatPriceDecimal(subtotal)}
                </span>
              </div>
              <p className="mt-1 text-xs text-ink-900/45">
                Taxes calculated at checkout. Scheduling is flexible & free.
              </p>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-heaven-600 text-sm font-semibold text-white transition-colors hover:bg-heaven-700"
              >
                Proceed to checkout
              </Link>
              <button
                onClick={closeCart}
                className="mt-2 w-full text-center text-xs font-medium text-ink-900/50 hover:text-ink-900"
              >
                Continue browsing
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
