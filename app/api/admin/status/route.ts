import { NextResponse } from "next/server";
import { denyUnlessAdmin, failure } from "@/lib/admin-route";
import { publishState } from "@/lib/github";

export async function GET(req: Request) {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;
  const commit = new URL(req.url).searchParams.get("commit") ?? undefined;
  if (commit && !/^[0-9a-f]{40}$/.test(commit)) return failure("Cerere invalidă.", 400);
  try {
    return NextResponse.json({ state: await publishState(commit) });
  } catch (e) {
    console.error(e);
    return failure("Nu am putut verifica republicarea.", 502);
  }
}
