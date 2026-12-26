import type { Metadata } from "next";
import Link from "next/link";
import { schedule } from "@/content/site";

export const metadata: Metadata = {
  title: "Program",
  description:
    "Orarul săptămânal al cursurilor Roza Dance: zile, ore și niveluri pentru fiecare grupă de copii și adulți. Sala e lângă metroul Ștefan cel Mare, București.",
};

export default function Program() {
  return (
    <>
      <section className="page-head wrap">
        <p className="eyebrow">Program</p>
        <h1 className="h1">Săptămâna <em>la sală</em></h1>
        <p className="lead">Toate grupele, zi cu zi. Lecțiile private se programează separat, telefonic.</p>
      </section>
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {schedule.filter((d) => d.slots.length > 0).map((d) => (
            <div key={d.day} className="day">
              <h3>{d.day}</h3>
              <div className="slots">
                {d.slots.map((s, i) => {
                  const inner = (
                    <>
                      <time>{s.time}</time>
                      <div>
                        <div className="t">{s.title}</div>
                        {s.note && <div className="n">{s.note}</div>}
                      </div>
                      {s.level ? <span className="level">{s.level}</span> : <span />}
                    </>
                  );
                  return s.course ? (
                    <Link key={i} href={`/cursuri/${s.course}`} className="slot">{inner}</Link>
                  ) : (
                    <div key={i} className="slot">{inner}</div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
