import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { adminConfigured, SESSION_COOKIE, validSession } from "./admin-auth";

export const failure = (error: string, status: number) => NextResponse.json({ error }, { status });

/** Întoarce răspunsul de eroare dacă cererea nu vine de la admin, altfel null. */
export async function denyUnlessAdmin(): Promise<NextResponse | null> {
  if (!adminConfigured()) return failure("Adminul nu e configurat pe server.", 503);
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return validSession(token) ? null : failure("Intră din nou în cont.", 401);
}
