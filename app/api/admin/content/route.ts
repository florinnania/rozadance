import { NextResponse } from "next/server";
import { denyUnlessAdmin, failure } from "@/lib/admin-route";
import { ContentError, parseContent } from "@/lib/content";
import { ConflictError, contentVersion, readContent, saveContent } from "@/lib/github";

// Se citește din GitHub, nu din build: imediat după o salvare, build-ul publicat e încă cel vechi.
export async function GET() {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;
  try {
    const file = await readContent();
    return NextResponse.json({ ...file, version: contentVersion(file.content) });
  } catch (e) {
    console.error(e);
    return failure("Nu am putut citi datele din GitHub.", 502);
  }
}

export async function PUT(req: Request) {
  const denied = await denyUnlessAdmin();
  if (denied) return denied;

  const body = (await req.json().catch(() => null)) as { content?: unknown; sha?: unknown } | null;
  if (typeof body?.sha !== "string") return failure("Cerere invalidă.", 400);
  try {
    const content = parseContent(body.content);
    const { sha } = await saveContent(content, body.sha);
    return NextResponse.json({ content, sha, version: contentVersion(content) });
  } catch (e) {
    if (e instanceof ContentError) return failure(e.message, 400);
    if (e instanceof ConflictError) {
      return failure("Datele au fost modificate între timp din altă parte. Reîncarcă pagina și refă modificarea.", 409);
    }
    console.error(e);
    return failure("Nu am putut salva în GitHub. Încearcă din nou.", 502);
  }
}
