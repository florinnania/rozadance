import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { courses, schedule } from "@/content/site";
import { breadcrumbLd, courseDescription, courseLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = courses.find((x) => x.slug === slug);
  return c ? { title: c.title, description: courseDescription(c) } : {};
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();

  const slots = schedule.flatMap((d) =>
    d.slots.filter((s) => s.course === slug).map((s) => ({ ...s, day: d.day })),
  );

  return (
    <>
      <JsonLd data={courseLd(course)} />
      <JsonLd data={breadcrumbLd([{ name: "Cursuri", path: "/cursuri" }, { name: course.title, path: `/cursuri/${slug}` }])} />
      <section className="page-head wrap">
        <Link href="/cursuri" className="eyebrow">← Cursuri</Link>
        <h1 className="h1">{course.title}</h1>
        <p className="lead">{course.short}</p>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap grid grid-2" style={{ gap: 40, alignItems: "start" }}>
          <div className="prose">
            {course.body.map((p) => <p key={p}>{p}</p>)}
            {course.dances && (
              <div>
                <p className="eyebrow" style={{ marginBottom: 12 }}>Ce înveți</p>
                <div className="chips">{course.dances.map((d) => <span key={d} className="chip">{d}</span>)}</div>
              </div>
            )}
          </div>

          <aside className="card">
            <div className="facts">
              <div className="fact"><span>Pentru cine</span><span>{course.audience}</span></div>
              {course.facts?.map((f) => (
                <div key={f.label} className="fact"><span>{f.label}</span><span>{f.value}</span></div>
              ))}
            </div>
            {slots.length > 0 && (
              <>
                <p className="eyebrow" style={{ marginTop: 28, marginBottom: 12 }}>În program</p>
                <div className="slots">
                  {slots.map((s, i) => (
                    <div key={i} className="slot" style={{ gridTemplateColumns: "1fr auto" }}>
                      <div>
                        <div className="t">{s.day}, {s.time}</div>
                        {s.note && <div className="n">{s.note}</div>}
                      </div>
                      {s.level && <span className="level">{s.level}</span>}
                    </div>
                  ))}
                </div>
              </>
            )}
            <div style={{ display: "grid", gap: 10, marginTop: 28 }}>
              <Link href="/contact#proba" className="btn btn-primary">Rezervă ora de probă</Link>
              <Link href="/tarife" className="btn btn-ghost">Vezi tarifele</Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
