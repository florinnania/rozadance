import type { Metadata } from "next";
import PayForm from "@/components/PayForm";

export const metadata: Metadata = { title: "Plată online", robots: { index: false } };

export default function Plata() {
  return (
    <>
      <section className="page-head wrap">
        <p className="eyebrow">Plată online</p>
        <h1 className="h1">Plătește <em>abonamentul</em></h1>
        <p className="lead">Alege abonamentul, completează datele și plătești cu cardul prin NETOPIA.</p>
      </section>
      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 640 }}>
          <PayForm />
        </div>
      </section>
    </>
  );
}
