import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { priceGroups, shows } from "@/content/site";
import { pricesLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Tarife",
  description:
    "Prețuri la Roza Dance: abonamente pentru adulți și copii, plata la ședință, lecții private, pachete pentru dansul mirilor și spectacole la evenimente.",
};

export default function Tarife() {
  return (
    <>
      <JsonLd data={pricesLd} />
      <section className="page-head wrap">
        <p className="eyebrow">Tarife</p>
        <h1 className="h1">Prețuri <em>clare</em></h1>
        <p className="lead">Abonamentele se pot plăti la sală sau online, cu cardul.</p>
        <div className="hero-actions">
          <Link href="/plata" className="btn btn-primary">Plătește online</Link>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap grid grid-2" style={{ alignItems: "start" }}>
          {priceGroups.map((g) => (
            <div key={g.title} className="card">
              <h2 className="h3" style={{ marginBottom: 8 }}>{g.title}</h2>
              <div className="price-list">
                {g.items.map((i) => (
                  <div key={i.id} className="price-row">
                    <div>
                      <div style={{ fontWeight: 600 }}>{i.name}</div>
                      {i.detail && <div className="muted" style={{ fontSize: 14 }}>{i.detail}</div>}
                    </div>
                    <span className="p">{i.price}<small>lei</small></span>
                  </div>
                ))}
              </div>
              <ul className="notes">{g.notes.map((n) => <li key={n}>{n}</li>)}</ul>
            </div>
          ))}

          <div className="card" style={{ background: "var(--dark)", color: "var(--bg)", borderColor: "transparent" }}>
            <h2 className="h3" style={{ marginBottom: 8 }}>Spectacole la evenimente</h2>
            <div className="chips" style={{ margin: "12px 0 8px" }}>
              {shows.types.map((t) => (
                <span key={t} className="chip" style={{ background: "#2b2221", borderColor: "#3a2e2d" }}>{t}</span>
              ))}
            </div>
            <div className="price-list">
              {shows.tiers.map((t) => (
                <div key={t.pairs} className="price-row" style={{ borderColor: "#3a2e2d" }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{t.pairs} · {t.duration}</div>
                    <div style={{ fontSize: 14, color: "#bfb2aa" }}>{t.detail}</div>
                  </div>
                  <span className="p">{t.price}<small style={{ color: "#bfb2aa" }}>lei</small></span>
                </div>
              ))}
            </div>
            <ul className="notes" style={{ color: "#bfb2aa" }}>
              <li>Același preț pentru fiecare tip de show.</li>
              <li>{shows.note}</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
