import { NextResponse } from "next/server";
import { priceGroups } from "@/content/site";
import { netopiaConfigured, startCardPayment } from "@/lib/netopia";

export async function POST(req: Request) {
  const { itemId, name, email, phone } = (await req.json()) as Record<string, string>;

  // Prețul se ia mereu de pe server, niciodată din browser.
  const item = priceGroups.flatMap((g) => g.items).find((i) => i.id === itemId && i.payable);
  if (!item || !name?.trim() || !email?.includes("@") || !phone?.trim()) {
    return NextResponse.json({ error: "Date incomplete." }, { status: 400 });
  }

  const origin = process.env.SITE_URL ?? new URL(req.url).origin;
  const orderId = `RD-${Date.now()}`;

  // Fără chei NETOPIA, prototipul rulează în mod demo.
  if (!netopiaConfigured()) {
    return NextResponse.json({ paymentURL: `${origin}/plata/rezultat?demo=1&order=${orderId}` });
  }

  const [firstName, ...rest] = name.trim().split(/\s+/);
  try {
    // TODO: salvează comanda în baza de date (status "pending") înainte de redirect.
    const { paymentURL } = await startCardPayment({
      orderId,
      amount: item.price,
      description: `Roza Dance: ${item.name}`,
      customer: { firstName, lastName: rest.join(" ") || firstName, email, phone },
      products: [{ name: item.name, code: item.id, price: item.price, quantity: 1 }],
      notifyUrl: `${origin}/api/plati/ipn`,
      redirectUrl: `${origin}/plata/rezultat?order=${orderId}`,
    });
    return NextResponse.json({ paymentURL });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Plata nu a putut fi inițiată." }, { status: 502 });
  }
}
