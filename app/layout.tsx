import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://rozadance.ro"),
  title: { default: "Roza Dance | Școală de dans în București", template: "%s | Roza Dance" },
  description:
    "Cursuri de dans pentru copii și adulți în Ștefan cel Mare: populare, latino, dansuri de societate, shuffle, zumba, pilates și dansul mirilor.",
  openGraph: { locale: "ro_RO", siteName: "Roza Dance", type: "website" },
};

export const viewport: Viewport = { themeColor: "#f7f2ec" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DanceSchool",
  name: site.name,
  telephone: "+40729068455",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Strada Barbu Văcărescu nr. 11",
    addressLocality: "București",
    addressRegion: "Sector 2",
    addressCountry: "RO",
  },
  sameAs: site.social.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <div className="sticky-cta">
          <a href={site.phoneHref} className="btn btn-call" aria-label="Sună-ne">☏</a>
          <Link href="/contact#proba" className="btn btn-primary">Rezervă ora de probă</Link>
        </div>
      </body>
    </html>
  );
}
