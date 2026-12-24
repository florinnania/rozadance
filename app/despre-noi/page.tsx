import type { Metadata } from "next";
import { about, google, reviews, team } from "@/content/site";

export const metadata: Metadata = { title: "Despre noi" };

export default function DespreNoi() {
  return (
    <>
      <section className="page-head wrap">
        <p className="eyebrow">Despre noi</p>
        <h1 className="h1">Cine <em>suntem?</em></h1>
        <div className="prose" style={{ marginTop: 28 }}>
          {about.map((p) => <p key={p}>{p}</p>)}
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <h2 className="h2 wrap" style={{ marginBottom: 32 }}>Echipa</h2>
        <div className="wrap grid grid-3">
          {team.map((t, i) => (
            <article key={t.name} className="card" style={{ padding: 0, overflow: "hidden" }}>
              {/* Înlocuiește cu o fotografie: /public/echipa/<nume>.jpg */}
              <div
                style={{
                  aspectRatio: "4 / 3",
                  background: i % 2 === 0
                    ? "linear-gradient(135deg, #ff8a9b, #e2445c 60%, #b3243c)"
                    : "linear-gradient(135deg, #3a2e2d, #171111)",
                  display: "grid",
                  placeItems: "center",
                  color: "#fff",
                  fontFamily: "var(--display)",
                  fontSize: 72,
                  fontStyle: "italic",
                }}
              >
                {t.name.split(" ").map((w) => w[0]).join("")}
              </div>
              <div style={{ padding: 28 }}>
                <h3 className="h3">{t.name}</h3>
                <p className="eyebrow" style={{ margin: "8px 0 16px" }}>{t.role}</p>
                <p className="muted">{t.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <h2 className="h2">Să ne <em>lăudăm?</em></h2>
          <p className="lead" style={{ marginTop: 20 }}>Lăsăm pe alții să ne laude, că noi suntem modești.</p>
          <div className="hero-actions" style={{ alignItems: "center", marginBottom: 40 }}>
            <a href={google.writeUrl} target="_blank" rel="noreferrer" className="btn btn-primary">Lasă o recenzie pe Google</a>
            <a href={google.reviewsUrl} target="_blank" rel="noreferrer" className="btn btn-light">
              <span aria-hidden style={{ color: "var(--rose)" }}>★★★★★</span> {google.rating} pe Google
            </a>
          </div>
          <div className="quotes">
            {reviews.map((r, i) => (
              <figure key={i} className="card">
                {r.google && <p className="stars"><span role="img" aria-label="5 stele din 5">★★★★★</span> pe Google</p>}
                <blockquote>{r.text}</blockquote>
                <figcaption>{r.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
