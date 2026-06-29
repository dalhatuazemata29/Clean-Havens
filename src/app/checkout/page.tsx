import Link from "next/link";
import { CheckoutForm } from "@/components/checkout-form";

export const metadata = {
  title: "Checkout — Clean Havens",
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-8">
        <Link
          href="/shop"
          className="text-sm font-medium text-ink-900/55 hover:text-heaven-700"
        >
          ← Continue browsing
        </Link>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          Checkout
        </h1>
        <p className="mt-2 text-ink-900/60">
          Confirm your details — no payment is due until after your service.
        </p>
      </div>
      <CheckoutForm />
    </div>
  );
}
