import { NextResponse } from "next/server";
import { adminConfigured, checkPassword, createSession, SESSION_COOKIE, SESSION_SECONDS } from "@/lib/admin-auth";
import { failure } from "@/lib/admin-route";

export async function POST(req: Request) {
  if (!adminConfigured()) return failure("Adminul nu e configurat pe server.", 503);
  const body = (await req.json().catch(() => null)) as { password?: unknown } | null;
  if (!checkPassword(body?.password)) return failure("Parolă greșită.", 401);

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, createSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
  return res;
}
