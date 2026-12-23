"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { priceGroups } from "@/content/site";

export default function PayForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    if (process.env.NEXT_PUBLIC_STATIC_DEMO) {
      // Previzualizare statică: nu există server, deci simulăm întoarcerea de la NETOPIA.
      router.push(`/plata/rezultat?demo=1&order=RD-${Date.now()}`);
      return;
    }
    const res = await fetch("/api/plati/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await res.json()) as { paymentURL?: string; error?: string };
    if (data.paymentURL) {
      window.location.href = data.paymentURL; // pagina securizată NETOPIA
      return;
    }
    setError(data.error ?? "Plata nu a putut fi inițiată.");
    setBusy(false);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      {priceGroups.map((g) => {
        const items = g.items.filter((i) => i.payable);
        if (!items.length) return null;
        return (
          <fieldset key={g.title} style={{ border: 0, display: "grid", gap: 8 }}>
            <legend className="eyebrow" style={{ marginBottom: 10 }}>{g.title}</legend>
            {items.map((i, idx) => (
              <label key={i.id} className="pay-option">
                <input type="radio" name="itemId" value={i.id} required defaultChecked={g === priceGroups[0] && idx === 0} />
                <span>
                  {i.name}
                  {i.detail && <span className="muted" style={{ fontSize: 14 }}> · {i.detail}</span>}
                </span>
                <span className="p">{i.price} lei</span>
              </label>
            ))}
          </fieldset>
        );
      })}

      <div className="card form" style={{ marginTop: 8 }}>
        <div className="field">
          <label htmlFor="pname">Nume complet</label>
          <input id="pname" name="name" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="pemail">Email</label>
          <input id="pemail" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="pphone">Telefon</label>
          <input id="pphone" name="phone" type="tel" required autoComplete="tel" />
        </div>
        {error && <p className="alert">{error}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? "Te redirecționăm…" : "Plătește cu cardul"}</button>
        <p className="muted" style={{ fontSize: 13 }}>
          Plata se face pe pagina securizată NETOPIA Payments. Nu stocăm datele cardului.
        </p>
      </div>
    </form>
  );
}
