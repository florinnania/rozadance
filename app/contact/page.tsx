import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Rezervă ora de probă la Roza Dance: telefon 0729 068 455, Strada Barbu Văcărescu nr. 11, Sector 2, la 2 minute de metroul Ștefan cel Mare.",
};

export default function Contact() {
  return (
    <>
      <section className="page-head wrap">
        <p className="eyebrow">Contact</p>
        <h1 className="h1">Hai să <em>vorbim</em></h1>
        <p className="lead">Sună-ne sau lasă-ne un mesaj și stabilim împreună ora de probă.</p>
      </section>
      <section className="section-tight" style={{ paddingTop: 0 }} id="proba">
        <div className="wrap grid grid-2" style={{ gap: 32, alignItems: "start" }}>
          <div className="card">
            <div className="facts">
              <div className="fact"><span>Telefon</span><a href={site.phoneHref}>{site.phone}</a></div>
              <div className="fact"><span>Email</span><a href={`mailto:${site.email}`}>{site.email}</a></div>
              <div className="fact"><span>Adresă</span><span>{site.address}</span></div>
            </div>
            <p className="muted" style={{ marginTop: 16 }}>{site.directions}</p>
            <div className="hero-actions" style={{ marginTop: 24 }}>
              <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-primary">Deschide în Maps</a>
              <a href={site.phoneHref} className="btn btn-ghost">Sună acum</a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
