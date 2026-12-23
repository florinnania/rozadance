import { NextResponse } from "next/server";
import { PAID_STATUSES, verifyIpn } from "@/lib/netopia";

// NETOPIA apelează acest endpoint după fiecare schimbare de status a plății (IPN).
// Confirmarea comenzii se face DOAR aici, nu pe pagina de întoarcere a clientului.
export async function POST(req: Request) {
  const raw = await req.text();

  if (!verifyIpn(raw, req.headers.get("Verification-token"))) {
    return NextResponse.json(
      { errorType: 2, errorCode: 1, errorMessage: "Invalid signature" },
      { status: 400 },
    );
  }

  const data = JSON.parse(raw) as {
    order?: { orderID?: string };
    payment?: { status?: number; ntpID?: string; amount?: number };
  };
  const orderId = data.order?.orderID;
  const status = data.payment?.status ?? -1;

  if (orderId && PAID_STATUSES.has(status)) {
    // TODO: marchează comanda ca plătită în baza de date (idempotent: IPN-ul poate veni de mai multe ori),
    // verifică suma, apoi trimite email de confirmare către client și către școală.
    console.log("Plată confirmată", orderId, data.payment?.ntpID);
  }

  // Formatul răspunsului: verifică-l în documentația NETOPIA v2 înainte de producție.
  return NextResponse.json({ errorType: 0, errorCode: null, errorMessage: "" });
}
