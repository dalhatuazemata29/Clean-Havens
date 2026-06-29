"use client";

import { useRouter } from "next/navigation";

export function AdminLogout() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.refresh();
  }

  return (
    <button
      onClick={logout}
      className="rounded-full border border-ink-900/15 bg-white px-4 py-2 text-sm font-medium text-ink-900/70 transition-colors hover:bg-sand-100"
    >
      Sign out
    </button>
  );
}
