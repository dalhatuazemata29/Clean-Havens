import Link from "next/link";

export const metadata = {
  title: "Booking Confirmed — Clean Havens",
};

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:py-28">
      <span className="flex h-20 w-20 animate-fade-up items-center justify-center rounded-full bg-heaven-100 text-heaven-600">
        <svg className="h-10 w-10" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 12.5l4 4 10-10"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <h1 className="animate-fade-up delay-1 mt-7 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
        Your home is booked!
      </h1>
      <p className="animate-fade-up delay-2 mt-4 max-w-md text-ink-900/65">
        Thank you for choosing Clean Havens. A confirmation email is on its way
        with your scheduling details and what to expect.
      </p>

      {ref && (
        <div className="animate-fade-up delay-2 mt-7 rounded-2xl bg-white px-8 py-5 ring-1 ring-ink-900/5">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-900/45">
            Booking reference
          </p>
          <p className="mt-1 font-serif text-2xl font-semibold text-heaven-700">
            {ref}
          </p>
        </div>
      )}

      <div className="animate-fade-up delay-3 mt-8 grid w-full gap-3 sm:grid-cols-3">
        {[
          { t: "We confirm", d: "A specialist team is assigned to your booking." },
          { t: "We arrive", d: "On time, fully equipped, ready to sanitize." },
          { t: "You relax", d: "Enjoy a spotless, heavenly-fresh home." },
        ].map((s, i) => (
          <div
            key={s.t}
            className="rounded-2xl bg-white p-5 text-left ring-1 ring-ink-900/5"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-heaven-600 text-xs font-bold text-white">
              {i + 1}
            </span>
            <p className="mt-3 font-semibold">{s.t}</p>
            <p className="mt-1 text-sm text-ink-900/55">{s.d}</p>
          </div>
        ))}
      </div>

      <div className="animate-fade-up delay-4 mt-10 flex flex-wrap justify-center gap-3">
        <Link
          href="/shop"
          className="flex h-12 items-center rounded-full bg-heaven-600 px-7 text-sm font-semibold text-white transition-colors hover:bg-heaven-700"
        >
          Book another service
        </Link>
        <Link
          href="/"
          className="flex h-12 items-center rounded-full border border-ink-900/15 bg-white px-7 text-sm font-semibold text-ink-900 transition-colors hover:bg-sand-100"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
