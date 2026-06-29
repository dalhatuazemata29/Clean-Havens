"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Review } from "@/db/schema";
import { Stars } from "./stars";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function timeAgo(date: Date) {
  const diff = Date.now() - date.getTime();
  const days = Math.floor(diff / 86400000);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months > 1 ? "s" : ""} ago`;
  return `${Math.floor(months / 12)} year${months >= 24 ? "s" : ""} ago`;
}

export function ReviewsSection({
  productId,
  reviews,
  rating,
  reviewCount,
}: {
  productId: number;
  reviews: Review[];
  rating: number;
  reviewCount: number;
}) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    author: "",
    location: "",
    title: "",
    review: "",
    rating: 5,
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const distribution = [5, 4, 3, 2, 1].map((star) => {
    const n = reviews.filter((r) => r.rating === star).length;
    return {
      star,
      n,
      pct: reviews.length ? Math.round((n / reviews.length) * 100) : 0,
    };
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.author.trim() || !form.title.trim() || !form.review.trim()) {
      setError("Please fill in your name, a title, and your review.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, ...form }),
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
      
      if (!res.ok || !data.ok) throw new Error(data?.error || "Failed");
      setDone(true);
      setShowForm(false);
      setForm({ author: "", location: "", title: "", review: "", rating: 5 });
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="reviews" className="scroll-mt-24">
      <div className="flex flex-col gap-8 rounded-3xl bg-white p-6 ring-1 ring-ink-900/5 sm:p-8 lg:flex-row lg:gap-12">
        {/* Summary */}
        <div className="lg:w-72 lg:shrink-0">
          <h2 className="font-serif text-2xl font-semibold">Customer reviews</h2>
          <div className="mt-4 flex items-end gap-3">
            <span className="font-serif text-5xl font-semibold leading-none">
              {rating.toFixed(1)}
            </span>
            <div className="pb-1">
              <Stars rating={rating} size="md" />
              <p className="mt-1 text-xs text-ink-900/50">
                {reviewCount} verified{" "}
                {reviewCount === 1 ? "review" : "reviews"}
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-1.5">
            {distribution.map((d) => (
              <div key={d.star} className="flex items-center gap-2 text-xs">
                <span className="w-3 text-ink-900/60">{d.star}</span>
                <svg className="h-3.5 w-3.5 text-amber-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                  <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.79L10 14.78l-5.2 2.73.99-5.79-4.21-4.1 5.82-.85L10 1.5z" />
                </svg>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink-900/10">
                  <div
                    className="h-full rounded-full bg-amber-400"
                    style={{ width: `${d.pct}%` }}
                  />
                </div>
                <span className="w-6 text-right text-ink-900/45">{d.n}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => {
              setShowForm((v) => !v);
              setDone(false);
            }}
            className="mt-6 w-full rounded-full bg-ink-900 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-900/90"
          >
            {showForm ? "Cancel" : "Write a review"}
          </button>
          {done && (
            <p className="mt-3 text-center text-xs font-medium text-heaven-700">
              Thanks! Your review has been published.
            </p>
          )}
        </div>

        {/* List + form */}
        <div className="flex-1">
          {showForm && (
            <form
              onSubmit={submit}
              className="mb-8 animate-fade-up rounded-2xl border border-ink-900/10 bg-sand-50 p-5"
            >
              <div className="mb-4 flex items-center gap-2">
                <span className="text-sm font-medium">Your rating</span>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onMouseEnter={() => setHoverRating(s)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setForm((f) => ({ ...f, rating: s }))}
                      aria-label={`${s} star${s > 1 ? "s" : ""}`}
                    >
                      <svg
                        className={`h-6 w-6 ${
                          (hoverRating || form.rating) >= s
                            ? "text-amber-400"
                            : "text-ink-900/20"
                        }`}
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden
                      >
                        <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.79L10 14.78l-5.2 2.73.99-5.79-4.21-4.1 5.82-.85L10 1.5z" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  value={form.author}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, author: e.target.value }))
                  }
                  placeholder="Your name"
                  className="h-11 rounded-xl border border-ink-900/10 bg-white px-3 text-sm focus:border-heaven-400 focus:outline-none"
                />
                <input
                  value={form.location}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, location: e.target.value }))
                  }
                  placeholder="Neighborhood (optional)"
                  className="h-11 rounded-xl border border-ink-900/10 bg-white px-3 text-sm focus:border-heaven-400 focus:outline-none"
                />
              </div>
              <input
                value={form.title}
                onChange={(e) =>
                  setForm((f) => ({ ...f, title: e.target.value }))
                }
                placeholder="Review title"
                className="mt-3 h-11 w-full rounded-xl border border-ink-900/10 bg-white px-3 text-sm focus:border-heaven-400 focus:outline-none"
              />
              <textarea
                value={form.review}
                onChange={(e) =>
                  setForm((f) => ({ ...f, review: e.target.value }))
                }
                placeholder="Tell us about your experience…"
                rows={4}
                className="mt-3 w-full rounded-xl border border-ink-900/10 bg-white px-3 py-2.5 text-sm focus:border-heaven-400 focus:outline-none"
              />
              {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="mt-4 rounded-full bg-heaven-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-heaven-700 disabled:opacity-60"
              >
                {submitting ? "Publishing…" : "Publish review"}
              </button>
            </form>
          )}

          {reviews.length === 0 ? (
            <p className="text-sm text-ink-900/55">
              No reviews yet — be the first to share your experience.
            </p>
          ) : (
            <ul className="space-y-6">
              {reviews.map((r) => (
                <li
                  key={r.id}
                  className="border-b border-ink-900/5 pb-6 last:border-0 last:pb-0"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-heaven-100 text-sm font-semibold text-heaven-700">
                      {initials(r.author)}
                    </span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="font-semibold">{r.author}</span>
                        {r.verified && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-heaven-50 px-2 py-0.5 text-[10px] font-semibold text-heaven-700">
                            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" aria-hidden>
                              <path d="M5 12.5l4 4 10-10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Verified
                          </span>
                        )}
                        <span className="text-xs text-ink-900/40">
                          · {r.location}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-2">
                        <Stars rating={r.rating} size="sm" />
                        <span className="text-xs text-ink-900/40">
                          {timeAgo(new Date(r.createdAt))}
                        </span>
                      </div>
                      <h4 className="mt-2 font-semibold">{r.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-ink-900/70">
                        {r.body}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
