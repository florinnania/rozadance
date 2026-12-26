import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { posts } from "@/content/site";
import { breadcrumbLd, postLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <article>
      <JsonLd data={postLd(p)} />
      <JsonLd data={breadcrumbLd([{ name: "Blog", path: "/blog" }, { name: p.title, path: `/blog/${slug}` }])} />
      <section className="page-head wrap">
        <Link href="/blog" className="eyebrow">← Blog</Link>
        <h1 className="h1" style={{ fontSize: "clamp(40px, 7vw, 80px)" }}>{p.title}</h1>
        <p className="muted" style={{ marginTop: 16 }}>
          {new Date(p.date).toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })}
        </p>
      </section>
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap prose">
          {p.body.map((para) => <p key={para}>{para}</p>)}
          <div className="hero-actions">
            <Link href="/cursuri/dansul-mirilor" className="btn btn-primary">Dansul mirilor</Link>
          </div>
        </div>
      </section>
    </article>
  );
}
