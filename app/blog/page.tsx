import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/content/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Sfaturi de la instructorii Roza Dance despre dansul mirilor, alegerea rochiei și primii pași pe ringul de dans.",
};

const fmt = (d: string) => new Date(d).toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" });

export default function Blog() {
  return (
    <>
      <section className="page-head wrap">
        <p className="eyebrow">Blog</p>
        <h1 className="h1">Note de <em>pe ring</em></h1>
      </section>
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap grid grid-2">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="course-card">
              <div>
                <p className="muted" style={{ fontSize: 14 }}>{fmt(p.date)}</p>
                <h2 className="h3" style={{ marginTop: 8 }}>{p.title}</h2>
                <p className="muted" style={{ marginTop: 10 }}>{p.excerpt}</p>
              </div>
              <div className="row"><span /><span className="arrow" aria-hidden>→</span></div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
