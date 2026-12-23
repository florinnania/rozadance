import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import ResultMessage from "./ResultMessage";

export const metadata: Metadata = { title: "Plată", robots: { index: false } };

// Confirmarea reală vine prin IPN (/api/plati/ipn). Aici doar afișăm un mesaj.
export default function Rezultat() {
  return (
    <section className="page-head wrap" style={{ minHeight: "50vh" }}>
      <p className="eyebrow">Plată</p>
      <h1 className="h1">Mulțumim<em>!</em></h1>
      <Suspense>
        <ResultMessage />
      </Suspense>
      <div className="hero-actions">
        <Link href="/" className="btn btn-ghost">Înapoi acasă</Link>
      </div>
    </section>
  );
}
