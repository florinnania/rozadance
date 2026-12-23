"use client";

import { useState } from "react";
import { courses } from "@/content/site";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const form = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (process.env.NEXT_PUBLIC_STATIC_DEMO) return setState("ok"); // previzualizare fără server
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        message: `Curs: ${form.course}\nTelefon: ${form.phone}\n\n${form.message}`,
      }),
    });
    if (res.ok) return setState("ok");
    setError(((await res.json()) as { error?: string }).error ?? "Ceva n-a mers.");
    setState("error");
  }

  if (state === "ok") {
    return (
      <div className="card" style={{ background: "var(--rose-soft)", borderColor: "transparent" }}>
        <h3 className="h3">Mulțumim!</h3>
        <p className="muted" style={{ marginTop: 8 }}>Te sunăm în curând să stabilim ora de probă.</p>
      </div>
    );
  }

  return (
    <form className="form card" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="name">Nume</label>
        <input id="name" name="name" required autoComplete="name" />
      </div>
      <div className="grid grid-2" style={{ gap: 16 }}>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="phone">Telefon</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="course">Ce vrei să încerci?</label>
        <select id="course" name="course" defaultValue={courses[0].title}>
          {courses.map((c) => <option key={c.slug}>{c.title}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="message">Mesaj</label>
        <textarea id="message" name="message" required placeholder="Spune-ne când ai timp și ce nivel ai." />
      </div>
      {state === "error" && <p className="alert">{error}</p>}
      <button className="btn btn-primary" disabled={state === "sending"}>
        {state === "sending" ? "Se trimite…" : "Trimite"}
      </button>
    </form>
  );
}
