import { NextResponse } from "next/server";
import data from "@/content/data.json";
import { denyUnlessAdmin } from "@/lib/admin-route";
import type { Content } from "@/lib/content";
import { contentVersion } from "@/lib/github";

// Versiunea conținutului din build-ul care rulează acum. Când e egală cu cea salvată, republicarea s-a terminat.
export async function GET() {
  const denied = await denyUnlessAdmin();
  return denied ?? NextResponse.json({ version: contentVersion(data as Content) });
}
