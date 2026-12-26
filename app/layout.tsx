import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { site, siteUrl } from "@/content/site";
import { businessLd } from "@/lib/seo";
import "./globals.css";

// Copia de pe GitHub Pages nu se indexează; cea de pe workers.dev primește „noindex” din next.config.ts.
const isDemo = process.env.NEXT_PUBLIC_STATIC_DEMO === "1";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Roza Dance | Școală de dans în București", template: "%s | Roza Dance" },
  description:
    "Cursuri de dans pentru copii și adulți în Ștefan cel Mare: populare, latino, dansuri de societate, shuffle, zumba, pilates și dansul mirilor.",
  openGraph: { locale: "ro_RO", siteName: "Roza Dance", type: "website" },
  twitter: { card: "summary_large_image" },
  ...(isDemo ? { robots: { index: false } } : { alternates: { canonical: "./" } }),
};

export const viewport: Viewport = { themeColor: "#f7f2ec" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>
        <JsonLd data={businessLd} />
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
