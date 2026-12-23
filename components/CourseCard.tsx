import Link from "next/link";
import type { Course } from "@/content/site";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Link href={`/cursuri/${course.slug}`} className="course-card">
      <div>
        <h3 className="h3">{course.title}</h3>
        <p className="muted" style={{ marginTop: 8 }}>{course.short}</p>
      </div>
      <div className="row">
        <span className="muted" style={{ fontSize: 14 }}>{course.audience}</span>
        <span className="arrow" aria-hidden>→</span>
      </div>
    </Link>
  );
}
