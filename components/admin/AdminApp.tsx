"use client";

import { useCallback, useEffect, useState } from "react";
import type { Content } from "@/lib/content";
import { CoursesEditor, PricesEditor, ReviewsEditor, ScheduleEditor, TeamEditor } from "./editors";

const TABS = [
  { id: "orar", label: "Orar", Editor: ScheduleEditor },
  { id: "cursuri", label: "Cursuri", Editor: CoursesEditor },
  { id: "tarife", label: "Tarife", Editor: PricesEditor },
  { id: "echipa", label: "Echipa", Editor: TeamEditor },
  { id: "recenzii", label: "Recenzii", Editor: ReviewsEditor },
];

type Publish = "none" | "pending" | "ok" | "failed" | "unknown";
const PUBLISH_TEXT: Record<Exclude<Publish, "none">, string> = {
  pending: "Salvat. Site-ul se actualizează, durează câteva minute…",
  ok: "Site-ul e la zi.",
  failed: "Ultima salvare NU a ajuns încă pe site, deși au trecut 10 minute. Anunță persoana care se ocupă de site.",
  unknown: "Nu am putut verifica dacă site-ul s-a actualizat.",
};
const MAX_CHECKS = 60; // la 10 secunde, deci 10 minute

async function api<T>(path: string, init?: RequestInit): Promise<{ status: number; data: T & { error?: string } }> {
  try {
    const res = await fetch(`/api/admin/${path}`, { headers: { "Content-Type": "application/json" }, ...init });
    return { status: res.status, data: await res.json() };
  } catch {
    return { status: 0, data: { error: "Fără conexiune. Încearcă din nou." } as T & { error?: string } };
  }
}

function changedPrices(before: Content, after: Content): string[] {
  const old = new Map(before.priceGroups.flatMap((g) => g.items).map((i) => [i.id, i]));
  return after.priceGroups.flatMap((g) => g.items).flatMap((i) => {
    const was = i.id ? old.get(i.id) : undefined;
    return was && was.price !== i.price ? [`${i.name}: ${was.price} → ${i.price} lei`] : [];
  });
}

export default function AdminApp() {
  const [view, setView] = useState<"loading" | "login" | "editor" | "error">("loading");
  const [saved, setSaved] = useState<Content | null>(null);
  const [draft, setDraft] = useState<Content | null>(null);
  const [sha, setSha] = useState("");
  const [version, setVersion] = useState(0); // remontează editoarele când se înlocuiesc datele
  const [tab, setTab] = useState("orar");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [publish, setPublish] = useState<{ state: Publish; version?: string }>({ state: "none" });

  const dirty = draft !== saved;

  const load = useCallback(async () => {
    const { status, data } = await api<{ content: Content; sha: string; version: string }>("content");
    if (status === 401) return setView("login");
    if (status !== 200) {
      setError(data.error ?? "Ceva n-a mers.");
      return setView("error");
    }
    setSaved(data.content);
    setDraft(data.content);
    setSha(data.sha);
    setVersion((v) => v + 1);
    setView("editor");
    const live = await api<{ version: string }>("status");
    if (live.status !== 200) setPublish({ state: "unknown" });
    else setPublish({ state: live.data.version === data.version ? "ok" : "pending", version: data.version });
  }, []);

  useEffect(() => void load(), [load]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  // Întreabă site-ul publicat ce versiune are, până ajunge la cea salvată.
  useEffect(() => {
    if (publish.state !== "pending") return;
    let checks = 0;
    const timer = setInterval(async () => {
      const { status, data } = await api<{ version: string }>("status");
      if (status === 200 && data.version === publish.version) setPublish({ state: "ok" });
      else if (++checks >= MAX_CHECKS) setPublish({ state: status === 200 ? "failed" : "unknown" });
    }, 10_000);
    return () => clearInterval(timer);
  }, [publish]);

  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const password = new FormData(e.currentTarget).get("password");
    const { status, data } = await api("login", { method: "POST", body: JSON.stringify({ password }) });
    setBusy(false);
    if (status !== 200) return setError(data.error ?? "Ceva n-a mers.");
    // Dacă sesiunea a expirat în timpul editării, modificările nesalvate rămân.
    if (draft) setView("editor");
    else await load();
  }

  async function save() {
    if (!draft || !saved) return;
    const prices = changedPrices(saved, draft);
    if (prices.length && !window.confirm(`Se schimbă prețurile, inclusiv la plata online:\n\n${prices.join("\n")}\n\nSalvezi?`)) return;
    setBusy(true);
    setError("");
    const { status, data } = await api<{ content: Content; sha: string; version: string }>("content", {
      method: "PUT",
      body: JSON.stringify({ content: draft, sha }),
    });
    setBusy(false);
    if (status !== 200) {
      setError(data.error ?? "Ceva n-a mers.");
      if (status === 401) setView("login");
      return;
    }
    setSaved(data.content);
    setDraft(data.content);
    setSha(data.sha);
    setVersion((v) => v + 1);
    setPublish({ state: "pending", version: data.version });
  }

  async function logout() {
    if (dirty && !window.confirm("Ai modificări nesalvate. Ieși fără să salvezi?")) return;
    const { status, data } = await api("logout", { method: "POST" });
    if (status !== 200) return setError(data.error ?? "Ceva n-a mers.");
    setSaved(null);
    setDraft(null);
    setView("login");
  }

  if (view === "loading") return <p className="adm-center muted">Se încarcă…</p>;
  if (view === "error") {
    return (
      <div className="adm-center form">
        <p className="alert" role="alert">{error}</p>
        <button className="btn btn-primary" onClick={() => { setError(""); setView("loading"); void load(); }}>Reîncearcă</button>
      </div>
    );
  }
  if (view === "login") {
    return (
      <form className="adm-center card form" onSubmit={login}>
        <h1 className="h3">Admin Roza Dance</h1>
        <input type="text" name="username" autoComplete="username" defaultValue="admin" hidden readOnly />
        <div className="field">
          <label htmlFor="password">Parola</label>
          <input id="password" name="password" type="password" required autoComplete="current-password" />
        </div>
        {error && <p className="alert" role="alert">{error}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? "Se verifică…" : "Intră"}</button>
      </form>
    );
  }

  const { Editor } = TABS.find((t) => t.id === tab)!;
  return (
    <>
      <div className="adm-top">
        <h1 className="h3">Admin</h1>
        <span>
          <a href="/" target="_blank" rel="noreferrer">Vezi site-ul</a>
          <button type="button" onClick={logout}>Ieși</button>
        </span>
      </div>
      <nav className="adm-tabs" aria-label="Secțiuni">
        {TABS.map((t) => (
          <button key={t.id} type="button" aria-current={t.id === tab ? "page" : undefined} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </nav>
      {publish.state !== "none" && (
        <p className={publish.state === "failed" ? "alert" : "adm-status muted"} role="status">{PUBLISH_TEXT[publish.state]}</p>
      )}
      <div key={`${tab}-${version}`} className="adm-body">
        {draft && <Editor content={draft} onChange={(changes) => setDraft({ ...draft, ...changes })} />}
      </div>
      <div className="adm-save">
        {error && <p className="alert" role="alert">{error}</p>}
        <button className="btn btn-primary" disabled={!dirty || busy} onClick={save}>
          {busy ? "Se salvează…" : dirty ? "Salvează" : "Nicio modificare"}
        </button>
      </div>
    </>
  );
}
