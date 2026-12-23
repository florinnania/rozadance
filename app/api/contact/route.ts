import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { name, email, message } = (await req.json()) as Record<string, string>;
  if (!name?.trim() || !email?.includes("@") || !message?.trim()) {
    return NextResponse.json({ error: "Completează numele, emailul și mesajul." }, { status: 400 });
  }
  // TODO: trimite mesajul pe email (de ex. cu Resend sau SMTP) și adaugă protecție anti-spam (Turnstile).
  console.log("Mesaj nou", { name, email, message });
  return NextResponse.json({ ok: true });
}
