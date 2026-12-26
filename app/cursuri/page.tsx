import type { Metadata } from "next";
import CourseCard from "@/components/CourseCard";
import { courses } from "@/content/site";

export const metadata: Metadata = {
  title: "Cursuri",
  description:
    "Cursuri de dans în București pentru copii și adulți: dansuri populare, latino, societate, shuffle, hip hop, zumba, pilates și gimnastică, în grupă sau individual.",
};

export default function Cursuri() {
  return (
    <>
      <section className="page-head wrap">
        <p className="eyebrow">Cursuri</p>
        <h1 className="h1">Tot ce <em>dansăm</em></h1>
        <p className="lead">De la horă la hip hop, pentru copii și adulți, în grupă sau individual.</p>
      </section>
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap grid grid-3">
          {courses.map((c) => <CourseCard key={c.slug} course={c} />)}
        </div>
      </section>
    </>
  );
}
