import { createHash, createPublicKey, verify } from "node:crypto";

// Client minimal pentru NETOPIA Payments API v2, scris doar cu fetch + node:crypto,
// ca să meargă la fel pe Vercel (Node.js) și pe Cloudflare Workers (cu nodejs_compat).
//
// Înainte de producție: verifică formatul exact al cererilor și al răspunsurilor
// în documentația oficială (https://doc.netopia-payments.com) și în specificația OpenAPI
// din sandbox. Câmpurile de mai jos urmează API-ul v2 așa cum e documentat la scriere.

const BASE_URL =
  process.env.NETOPIA_LIVE === "true"
    ? "https://secure.mobilpay.ro/pay"
    : "https://secure.sandbox.netopia-payments.com";

export const netopiaConfigured = () =>
  Boolean(process.env.NETOPIA_API_KEY && process.env.NETOPIA_POS_SIGNATURE);

export type StartPaymentInput = {
  orderId: string;
  amount: number; // lei
  description: string;
  customer: { firstName: string; lastName: string; email: string; phone: string };
  products: { name: string; code: string; price: number; quantity: number }[];
  notifyUrl: string; // IPN
  redirectUrl: string; // unde se întoarce clientul
};

export async function startCardPayment(input: StartPaymentInput) {
  const body = {
    config: {
      emailTemplate: "",
      notifyUrl: input.notifyUrl,
      redirectUrl: input.redirectUrl,
      language: "ro",
    },
    payment: { options: { installments: 0, bonus: 0 }, instrument: null, data: {} },
    order: {
      ntpID: "",
      posSignature: process.env.NETOPIA_POS_SIGNATURE,
      dateTime: new Date().toISOString(),
      description: input.description,
      orderID: input.orderId,
      amount: input.amount,
      currency: "RON",
      billing: {
        email: input.customer.email,
        phone: input.customer.phone,
        firstName: input.customer.firstName,
        lastName: input.customer.lastName,
        city: "București",
        country: 642,
        state: "București",
        postalCode: "",
        details: "",
      },
      products: input.products.map((p) => ({ ...p, category: "Cursuri", vat: 0 })),
      installments: { selected: 0, available: [0] },
      data: {},
    },
  };

  const res = await fetch(`${BASE_URL}/payment/card/start`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: process.env.NETOPIA_API_KEY ?? "",
    },
    body: JSON.stringify(body),
  });

  const data = (await res.json().catch(() => ({}))) as {
    payment?: { paymentURL?: string; ntpID?: string; status?: number };
    error?: { code?: string; message?: string };
  };

  if (!res.ok || !data.payment?.paymentURL) {
    throw new Error(`Netopia: ${data.error?.message ?? res.statusText}`);
  }
  return { paymentURL: data.payment.paymentURL, ntpID: data.payment.ntpID };
}

// Statusuri NETOPIA v2 tratate ca plată reușită (verifică lista completă în documentație).
export const PAID_STATUSES = new Set([3, 5]);

/**
 * Verifică semnătura IPN: NETOPIA trimite un JWT în headerul "Verification-token",
 * semnat RS512 cu cheia lor privată. Payload-ul conține hash-ul SHA-512 al corpului cererii.
 * Cheia publică o descarci din contul NETOPIA și o pui în NETOPIA_PUBLIC_KEY (format PEM).
 */
export function verifyIpn(rawBody: string, token: string | null): boolean {
  const publicKeyPem = process.env.NETOPIA_PUBLIC_KEY;
  if (!token || !publicKeyPem) return false;

  const [header, payload, signature] = token.split(".");
  if (!header || !payload || !signature) return false;

  const ok = verify(
    "RSA-SHA512",
    Buffer.from(`${header}.${payload}`),
    createPublicKey(publicKeyPem.replace(/\\n/g, "\n")),
    Buffer.from(signature, "base64url"),
  );
  if (!ok) return false;

  const claims = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
    iss?: string;
    aud?: string | string[];
    sub?: string;
  };
  const aud = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  const bodyHash = createHash("sha512").update(rawBody).digest("base64");

  return (
    claims.iss === "NETOPIA Payments" &&
    aud.includes(process.env.NETOPIA_POS_SIGNATURE) &&
    claims.sub === bodyHash
  );
}
