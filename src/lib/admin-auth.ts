import { cookies } from "next/headers";
import { createHash } from "crypto";

// Set ADMIN_PASSWORD in your environment to override this default.
// (Change it before sharing your site publicly.)
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "cleanheavens";

export const ADMIN_COOKIE = "ch_admin";

// A lightweight signed token: hash of the password + a fixed salt.
// Good enough to gate a private dashboard; not a full auth system.
export function adminToken(): string {
  return createHash("sha256")
    .update(`${ADMIN_PASSWORD}:clean-heavens-admin`)
    .digest("hex");
}

export async function isAdminAuthed(): Promise<boolean> {
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === adminToken();
}
