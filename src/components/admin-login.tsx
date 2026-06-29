"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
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
      
      if (!res.ok || !data.ok) throw new Error(data?.error || "Login failed.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4">
      <div className="rounded-3xl bg-white p-8 ring-1 ring-ink-900/5">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-heaven-600 text-white">
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M6 11V8a6 6 0 0 1 12 0v3" stroke="currentColor" strokeWidth="1.6" />
            <rect x="4" y="11" width="16" height="9" rx="2" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </span>
        <h1 className="mt-5 font-serif text-2xl font-semibold">
          Owner dashboard
        </h1>
        <p className="mt-2 text-sm text-ink-900/55">
          Enter your admin password to view bookings.
        </p>
        <form onSubmit={submit} className="mt-6">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            autoFocus
            className="h-12 w-full rounded-xl border border-ink-900/10 bg-sand-50 px-4 text-sm focus:border-heaven-500 focus:outline-none focus:ring-2 focus:ring-heaven-500/15"
          />
          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-heaven-600 text-sm font-semibold text-white transition-colors hover:bg-heaven-700 disabled:opacity-60"
          >
            {loading ? "Checking…" : "Sign in"}
          </button>
        </form>
      </div>
      <p className="mt-4 text-center text-xs text-ink-900/40">
        Tip: set an <code className="font-mono">ADMIN_PASSWORD</code> environment
        variable to choose your own password.
      </p>
    </div>
  );
}
