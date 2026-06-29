import { cookies } from "next/headers";
import {
  ADMIN_COOKIE,
  ADMIN_PASSWORD,
  adminToken,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const { password } = await request.json();
    if (password !== ADMIN_PASSWORD) {
      return Response.json(
        { ok: false, error: "Incorrect password." },
        { status: 401 },
      );
    }
    const store = await cookies();
    store.set(ADMIN_COOKIE, adminToken(), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { ok: false, error: "Login failed." },
      { status: 400 },
    );
  }
}

export async function DELETE() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  return Response.json({ ok: true });
}
