import type { Metadata } from "next";
import { about, team } from "@/content/site";

export const metadata: Metadata = { title: "Despre noi" };

export default function Despre() {
  return (
    <>
      <section className="page-head wrap">
        <p className="eyebrow">Despre noi</p>
        <h1 className="h1">O școală de <em>familie</em></h1>
        <p className="lead">{about.story}</p>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap grid grid-2">
          {team.map((t, i) => (
            <article key={t.name} className="card" style={{ padding: 0, overflow: "hidden" }}>
              {/* Înlocuiește cu o fotografie: /public/echipa/<nume>.jpg */}
              <div
                style={{
                  aspectRatio: "4 / 3",
                  background: i === 0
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
                <h2 className="h3">{t.name}</h2>
                <p className="eyebrow" style={{ margin: "8px 0 16px" }}>{t.role}</p>
                <p className="muted">{t.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <p className="eyebrow">Misiunea noastră</p>
          <p className="h2" style={{ marginTop: 16, maxWidth: "22ch" }}>
            Minte sănătoasă în <em>corp sănătos.</em>
          </p>
          <p className="lead" style={{ marginTop: 24 }}>{about.mission}</p>
        </div>
      </section>
    </>
  );
}
