import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-28 text-center">
      <p className="font-serif text-7xl font-semibold text-heaven-600">404</p>
      <h1 className="mt-4 font-serif text-3xl font-semibold">
        This page slipped down the drain
      </h1>
      <p className="mt-3 text-ink-900/60">
        The page you&apos;re looking for couldn&apos;t be found — but your home
        can still be spotless.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-flex h-12 items-center rounded-full bg-heaven-600 px-7 text-sm font-semibold text-white transition-colors hover:bg-heaven-700"
      >
        Browse services
      </Link>
    </div>
  );
}
