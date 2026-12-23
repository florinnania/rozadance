import Link from "next/link";
import { courses, nav, site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="big">
          Hai la <em>dans.</em>
        </p>
        <div className="footer-grid">
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={site.phoneHref}>{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={site.mapsUrl} target="_blank" rel="noreferrer">{site.address}</a></li>
            </ul>
          </div>
          <div>
            <h4>Cursuri</h4>
            <ul>
              {courses.slice(0, 6).map((c) => (
                <li key={c.slug}><Link href={`/cursuri/${c.slug}`}>{c.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Site</h4>
            <ul>
              {nav.map((n) => (
                <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
              ))}
              <li><Link href="/plata">Plătește online</Link></li>
            </ul>
          </div>
          <div>
            <h4>Social</h4>
            <ul>
              {site.social.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Roza Dance</span>
          <span>Școală de dans în Ștefan cel Mare, București</span>
        </div>
      </div>
    </footer>
  );
}
