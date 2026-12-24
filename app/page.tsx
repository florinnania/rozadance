import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import { courses, services, site, styles, whyUs } from "@/content/site";

const marquee = ["Salsa", "Vals vienez", "Hora", "Bachata", "Shuffle", "Tango", "Sârba", "Cha-cha", "Zumba", "Jive"];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-blob" />
        <div className="wrap" style={{ position: "relative" }}>
          <p className="eyebrow">Școală de dans · Ștefan cel Mare</p>
          <h1 className="h1">
            Dansează.<br />
            <em>De plăcere.</em>
          </h1>
          <p className="lead">
            Populare, latino și dansuri de societate pentru copii și adulți. Plus dansul mirilor, spectacole pentru
            evenimente și lecții private.
          </p>
          <div className="hero-actions">
            <Link href="/contact#proba" className="btn btn-primary">Rezervă ora de probă</Link>
            <Link href="/program" className="btn btn-ghost">Vezi programul</Link>
          </div>
          <div className="hero-meta">
            <div><strong>{courses.length}</strong>cursuri diferite</div>
            <div><strong>4–12 ani</strong>grupe pentru copii</div>
            <div><strong>2 min</strong>de metroul Ștefan cel Mare</div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[...marquee, ...marquee].map((m, i) => <span key={i}>{m}</span>)}
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Cursuri</p>
              <h2 className="h2" style={{ marginTop: 12 }}>Alege-ți <em>ritmul</em></h2>
            </div>
            <Link href="/cursuri" className="btn btn-ghost">Toate cursurile</Link>
          </div>
          <div className="grid grid-3">
            {courses.slice(0, 6).map((c) => <CourseCard key={c.slug} course={c} />)}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <p className="eyebrow">Ce dansăm</p>
          <h2 className="h2" style={{ marginTop: 12, marginBottom: 16 }}>Trei lumi, <em>un ring</em></h2>
          <p className="lead" style={{ marginBottom: 40 }}>
            Cursurile de grup merg în module de două luni. Modulele de populare durează o lună.
          </p>
          <div className="grid grid-3">
            {styles.map((s) => (
              <div key={s.title} className="card">
                <h3 className="h3" style={{ marginBottom: 18 }}>{s.title}</h3>
                <div className="chips">
                  {s.dances.map((d) => (
                    <span key={d} className="chip" style={{ background: "#2b2221", borderColor: "#3a2e2d" }}>{d}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid grid-2" style={{ gap: 48, alignItems: "start" }}>
          <div>
            <p className="eyebrow">Servicii</p>
            <h2 className="h2" style={{ marginTop: 12 }}>Pentru orice <em>ocazie</em></h2>
            <p className="lead" style={{ marginTop: 20 }}>
              De la prima oră de dans până la primul dans ca soț și soție.
            </p>
          </div>
          <div>
            {services.map((s, i) => (
              <div key={s.title} className="service">
                <span className="num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--rose-soft)" }}>
        <div className="wrap">
          <p className="eyebrow">De ce Roza Dance</p>
          <h2 className="h2" style={{ marginTop: 12, marginBottom: 40 }}>Venim pentru <em>bucurie</em></h2>
          <div className="grid grid-2" style={{ gap: 32 }}>
            {whyUs.map((w) => (
              <div key={w.title} className="why">
                <h3>{w.title}</h3>
                <p className="muted">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid grid-2" style={{ gap: 32, alignItems: "center" }}>
          <div>
            <p className="eyebrow">Unde ne găsești</p>
            <h2 className="h2" style={{ marginTop: 12 }}>Barbu <em>Văcărescu</em> 11</h2>
            <p className="lead" style={{ marginTop: 20 }}>{site.directions}</p>
            <div className="hero-actions">
              <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-primary">Deschide în Maps</a>
              <a href={site.phoneHref} className="btn btn-ghost">{site.phone}</a>
            </div>
          </div>
          <div className="card" style={{ display: "grid", gap: 4 }}>
            <div className="fact"><span>Telefon</span><span>{site.phone}</span></div>
            <div className="fact"><span>Email</span><span>{site.email}</span></div>
            <div className="fact"><span>Adresă</span><span>Sector 2, București</span></div>
            <div className="fact" style={{ border: 0 }}><span>Metrou</span><span>Ștefan cel Mare</span></div>
          </div>
        </div>
      </section>
    </>
  );
}
