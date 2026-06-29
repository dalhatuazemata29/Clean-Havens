"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { formatPriceDecimal } from "@/lib/format";

const TAX_RATE = 0.08;

const inputClass =
  "h-12 w-full rounded-xl border border-ink-900/10 bg-white px-4 text-sm focus:border-heaven-500 focus:outline-none focus:ring-2 focus:ring-heaven-500/15";

export function CheckoutForm() {
  const router = useRouter();
  const { items, subtotal, clear, hydrated } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    scheduledDate: "",
    notes: "",
  });

  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + tax;

  function update(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const required: (keyof typeof form)[] = [
      "customerName",
      "email",
      "phone",
      "address",
      "city",
      "postalCode",
    ];
    for (const key of required) {
      if (!form[key].trim()) {
        setError("Please complete all required fields.");
        return;
      }
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({ slug: i.slug, quantity: i.quantity })),
        }),
      });

      let data;
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await res.json();
      } else {
        const text = await res.text();
        throw new Error(
          res.ok
            ? "Server returned an unexpected format."
            : `Server error (${res.status}): ${text.slice(0, 100) || "Gateway error"}`
        );
      }

      if (!res.ok || !data.ok) throw new Error(data?.error || "Checkout failed.");
      clear();
      router.push(`/checkout/success?ref=${encodeURIComponent(data.reference)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setSubmitting(false);
    }
  }

  if (hydrated && items.length === 0) {
    return (
      <div className="mx-auto max-w-md rounded-3xl bg-white p-12 text-center ring-1 ring-ink-900/5">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-heaven-100 text-heaven-600">
          <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M6 7h12l-1 11.5a2 2 0 0 1-2 1.8H9a2 2 0 0 1-2-1.8L6 7Z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M9 7a3 3 0 0 1 6 0" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
        <h2 className="mt-5 font-serif text-2xl font-semibold">
          Your cart is empty
        </h2>
        <p className="mt-2 text-sm text-ink-900/55">
          Add a sanitation service before checking out.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex rounded-full bg-heaven-600 px-6 py-3 text-sm font-semibold text-white hover:bg-heaven-700"
        >
          Browse services
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
      {/* Form */}
      <form onSubmit={submit} className="order-2 lg:order-1">
        <div className="rounded-3xl bg-white p-6 ring-1 ring-ink-900/5 sm:p-8">
          <Section number={1} title="Contact details">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" required>
                <input
                  className={inputClass}
                  value={form.customerName}
                  onChange={(e) => update("customerName", e.target.value)}
                  placeholder="Alex Morgan"
                  autoComplete="name"
                />
              </Field>
              <Field label="Phone" required>
                <input
                  className={inputClass}
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="(555) 012-3456"
                  autoComplete="tel"
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Email" required>
                  <input
                    className={inputClass}
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@home.com"
                    autoComplete="email"
                  />
                </Field>
              </div>
            </div>
          </Section>

          <div className="my-8 h-px bg-ink-900/5" />

          <Section number={2} title="Service address">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Street address" required>
                  <input
                    className={inputClass}
                    value={form.address}
                    onChange={(e) => update("address", e.target.value)}
                    placeholder="24 Birchwood Lane"
                    autoComplete="street-address"
                  />
                </Field>
              </div>
              <Field label="City" required>
                <input
                  className={inputClass}
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  placeholder="Maplewood"
                />
              </Field>
              <Field label="Postal code" required>
                <input
                  className={inputClass}
                  value={form.postalCode}
                  onChange={(e) => update("postalCode", e.target.value)}
                  placeholder="01234"
                  autoComplete="postal-code"
                />
              </Field>
            </div>
          </Section>

          <div className="my-8 h-px bg-ink-900/5" />

          <Section number={3} title="Scheduling & notes">
            <div className="grid gap-4">
              <Field label="Preferred date (optional)">
                <input
                  className={inputClass}
                  type="date"
                  value={form.scheduledDate}
                  onChange={(e) => update("scheduledDate", e.target.value)}
                />
              </Field>
              <Field label="Access notes (optional)">
                <textarea
                  className="w-full rounded-xl border border-ink-900/10 bg-white px-4 py-3 text-sm focus:border-heaven-500 focus:outline-none focus:ring-2 focus:ring-heaven-500/15"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => update("notes", e.target.value)}
                  placeholder="Gate code, pets, parking, areas to prioritize…"
                />
              </Field>
            </div>
          </Section>

          {error && (
            <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-7 flex h-14 w-full items-center justify-center rounded-full bg-heaven-600 text-base font-semibold text-white transition-all hover:bg-heaven-700 active:scale-[0.99] disabled:opacity-60"
          >
            {submitting
              ? "Confirming your booking…"
              : `Confirm booking · ${formatPriceDecimal(total)}`}
          </button>
          <p className="mt-3 flex items-center justify-center gap-2 text-xs text-ink-900/45">
            <svg className="h-4 w-4 text-heaven-600" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M6 11V8a6 6 0 0 1 12 0v3" stroke="currentColor" strokeWidth="1.6" />
              <rect x="4" y="11" width="16" height="9" rx="2" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            No payment due today — pay securely after your service.
          </p>
        </div>
      </form>

      {/* Summary */}
      <aside className="order-1 lg:order-2">
        <div className="rounded-3xl bg-white p-6 ring-1 ring-ink-900/5 lg:sticky lg:top-24">
          <h2 className="font-serif text-xl font-semibold">Order summary</h2>
          <ul className="mt-5 space-y-4">
            {items.map((item) => (
              <li key={item.slug} className="flex gap-3">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-ink-900/5">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink-900 px-1 text-[11px] font-bold text-white">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-center">
                  <p className="text-sm font-semibold leading-tight">
                    {item.name}
                  </p>
                  <p className="text-xs text-ink-900/45">{item.duration}</p>
                </div>
                <span className="self-center text-sm font-semibold">
                  {formatPriceDecimal(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-2 border-t border-ink-900/5 pt-5 text-sm">
            <Row label="Subtotal" value={formatPriceDecimal(subtotal)} />
            <Row label="Estimated tax (8%)" value={formatPriceDecimal(tax)} />
            <Row label="Scheduling" value="Free" accent />
            <div className="mt-3 flex items-center justify-between border-t border-ink-900/5 pt-3">
              <span className="font-semibold">Total</span>
              <span className="font-serif text-2xl font-semibold">
                {formatPriceDecimal(total)}
              </span>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 rounded-xl bg-heaven-50 px-4 py-3 text-xs text-heaven-800">
            <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 12.5l4 4 10-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            100% satisfaction guarantee — we re-clean free if you&apos;re not
            delighted.
          </div>
        </div>
      </aside>
    </div>
  );
}

function Section({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-heaven-600 text-sm font-bold text-white">
          {number}
        </span>
        <h3 className="font-serif text-lg font-semibold">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-900/50">
        {label} {required && <span className="text-heaven-600">*</span>}
      </span>
      {children}
    </label>
  );
}

function Row({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ink-900/55">{label}</span>
      <span className={accent ? "font-semibold text-heaven-700" : "font-medium"}>
        {value}
      </span>
    </div>
  );
}
