import type { MetadataRoute } from "next";
import { courses, nav, posts, siteUrl } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...nav.map((n) => ({ url: siteUrl + n.href })),
    ...courses.map((c) => ({ url: `${siteUrl}/cursuri/${c.slug}` })),
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
