// Date structurate schema.org (JSON-LD). Orarul, cursurile și tarifele vin din data.json, deci se actualizează din /admin.
// Recenziile nu sunt marcate intenționat: Google nu acceptă stele pentru recenziile afișate de firmă despre ea însăși.

import { google, priceGroups, schedule, site, siteUrl } from "@/content/site";
import type { Course } from "@/lib/content";

const businessId = `${siteUrl}/#scoala`;
const EVENT_SERVICES = ["dansul-mirilor", "evenimente"]; // servicii la cerere, nu cursuri cu orar
const DAY_URLS: Record<string, string> = {
  Luni: "Monday", Marți: "Tuesday", Miercuri: "Wednesday", Joi: "Thursday",
  Vineri: "Friday", Sâmbătă: "Saturday", Duminică: "Sunday",
};

export const courseDescription = (c: Course) =>
  `${c.title} în București, lângă metroul Ștefan cel Mare. ${c.short} Pentru cine: ${c.audience}.`;

export const businessLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  "@id": businessId,
  name: site.name,
  description: site.tagline,
  url: siteUrl,
  image: `${siteUrl}/opengraph-image.png`,
  telephone: "+40729068455",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Strada Barbu Văcărescu nr. 11",
    addressLocality: "București",
    addressRegion: "Sector 2",
    addressCountry: "RO",
  },
  geo: { "@type": "GeoCoordinates", latitude: 44.4538, longitude: 26.1047 },
  hasMap: google.reviewsUrl,
  sameAs: site.social.map((s) => s.href),
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((i, n) => ({
    "@type": "ListItem", position: n + 1, name: i.name, item: siteUrl + i.path,
  })),
});

export function courseLd(c: Course) {
  const base = {
    "@context": "https://schema.org",
    name: c.title,
    description: [c.short, ...c.body].join(" "),
    url: `${siteUrl}/cursuri/${c.slug}`,
    provider: { "@id": businessId },
  };
  if (EVENT_SERVICES.includes(c.slug)) {
    return { ...base, "@type": "Service", areaServed: "București", audience: { "@type": "Audience", audienceType: c.audience } };
  }
  const instances = schedule.flatMap((d) =>
    d.slots.filter((s) => s.course === c.slug).map((s) => {
      const [startTime, endTime] = s.time.match(/\d{1,2}:\d{2}/g) ?? [];
      return {
        "@type": "CourseInstance",
        name: [s.title, s.level].filter(Boolean).join(", "),
        courseMode: "Onsite",
        location: { "@id": businessId },
        courseSchedule: {
          "@type": "Schedule",
          repeatFrequency: "P1W",
          byDay: `https://schema.org/${DAY_URLS[d.day]}`,
          startTime,
          endTime,
          scheduleTimezone: "Europe/Bucharest",
        },
      };
    }),
  );
  return {
    ...base,
    "@type": "Course",
    inLanguage: "ro",
    audience: { "@type": "Audience", audienceType: c.audience },
    ...(instances.length > 0 && { hasCourseInstance: instances }),
  };
}

export const pricesLd = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  "@id": businessId,
  name: site.name,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Tarife",
    itemListElement: priceGroups.map((g) => ({
      "@type": "OfferCatalog",
      name: g.title,
      itemListElement: g.items.map((i) => ({
        "@type": "Offer",
        name: [i.name, i.detail].filter(Boolean).join(", "),
        price: i.price,
        priceCurrency: "RON",
        url: `${siteUrl}/tarife`,
      })),
    })),
  },
};

export const postLd = (p: { slug: string; title: string; date: string; excerpt: string }) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: p.title,
  description: p.excerpt,
  datePublished: p.date,
  inLanguage: "ro",
  mainEntityOfPage: `${siteUrl}/blog/${p.slug}`,
  author: { "@id": businessId },
  publisher: { "@id": businessId },
});
