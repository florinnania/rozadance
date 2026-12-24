"use client";

import type { Content } from "@/lib/content";
import { Field, Lines, ListEditor } from "./ui";

type Props = { content: Content; onChange: (changes: Partial<Content>) => void };

const replaceAt = <T,>(list: T[], index: number, changes: Partial<T>) =>
  list.map((x, i) => (i === index ? { ...x, ...changes } : x));

export function ScheduleEditor({ content, onChange }: Props) {
  return content.schedule.map((d, di) => (
    <section key={d.day} className="adm-group">
      <h2 className="h3">{d.day}</h2>
      <ListEditor
        items={d.slots}
        onChange={(slots) => onChange({ schedule: replaceAt(content.schedule, di, { slots }) })}
        blank={() => ({ time: "19:00–20:00", title: "" })}
        addLabel="Adaugă oră"
        title={(s) => s.title}
        subtitle={(s) => [s.time, s.level].filter(Boolean).join(" · ")}
        sortable={false}
      >
        {(s, patch) => {
          const [start = "", end = ""] = s.time.split("–");
          return (
            <>
              <Field label="Grupa" value={s.title} onChange={(title) => patch({ title })} />
              <div className="adm-pair">
                <Field label="De la" type="time" value={start} onChange={(v) => patch({ time: `${v}–${end}` })} />
                <Field label="Până la" type="time" value={end} onChange={(v) => patch({ time: `${start}–${v}` })} />
              </div>
              <Field label="Nivel (opțional)" value={s.level ?? ""} onChange={(level) => patch({ level })} />
              <Field label="Notă (opțional)" value={s.note ?? ""} onChange={(note) => patch({ note })} />
              <label className="field">
                <span className="adm-label">Duce la cursul</span>
                <select value={s.course ?? ""} onChange={(e) => patch({ course: e.target.value || undefined })}>
                  <option value="">Fără link</option>
                  {content.courses.filter((c) => c.slug).map((c) => (
                    <option key={c.slug} value={c.slug}>{c.title}</option>
                  ))}
                </select>
              </label>
            </>
          );
        }}
      </ListEditor>
    </section>
  ));
}

export function CoursesEditor({ content, onChange }: Props) {
  return (
    <ListEditor
      items={content.courses}
      onChange={(courses) => onChange({ courses })}
      blank={() => ({ slug: "", title: "", short: "", audience: "", body: [] })}
      addLabel="Adaugă curs"
      title={(c) => c.title}
      subtitle={(c) => c.short}
      confirmDelete={(c) => `Ștergi cursul „${c.title}”? Pagina lui dispare, iar orele din orar rămân fără link.`}
    >
      {(c, patch) => (
        <>
          <Field label="Nume" value={c.title} onChange={(title) => patch({ title })} />
          <Field label="Descriere scurtă" value={c.short} onChange={(short) => patch({ short })} />
          <Field label="Pentru cine" value={c.audience} onChange={(audience) => patch({ audience })} />
          <Lines label="Descriere" rows={7} hint="Fiecare rând nou e un paragraf." value={c.body} onChange={(body) => patch({ body })} />
          <Lines label="Ce înveți (opțional)" rows={5} hint="Câte unul pe rând." value={c.dances} onChange={(dances) => patch({ dances })} />
          <div>
            <p className="adm-label">Detalii (opțional)</p>
            <ListEditor
              items={c.facts ?? []}
              onChange={(facts) => patch({ facts })}
              blank={() => ({ label: "", value: "" })}
              addLabel="Adaugă detaliu"
              title={(f) => f.label}
              subtitle={(f) => f.value}
            >
              {(f, patchFact) => (
                <>
                  <Field label="Etichetă (ex. Durată)" value={f.label} onChange={(label) => patchFact({ label })} />
                  <Field label="Text (ex. 50 de minute)" value={f.value} onChange={(value) => patchFact({ value })} />
                </>
              )}
            </ListEditor>
          </div>
        </>
      )}
    </ListEditor>
  );
}

export function PricesEditor({ content, onChange }: Props) {
  return content.priceGroups.map((g, gi) => {
    const update = (changes: Partial<typeof g>) => onChange({ priceGroups: replaceAt(content.priceGroups, gi, changes) });
    return (
      <section key={gi} className="adm-group">
        <h2 className="h3">{g.title}</h2>
        <ListEditor
          items={g.items}
          onChange={(items) => update({ items })}
          blank={() => ({ id: "", name: "", price: 0 })}
          addLabel="Adaugă tarif"
          title={(i) => i.name}
          subtitle={(i) => [i.detail, `${i.price || "?"} lei`].filter(Boolean).join(" · ")}
        >
          {(i, patch) => (
            <>
              <Field label="Nume" value={i.name} onChange={(name) => patch({ name })} />
              <Field label="Detalii (opțional)" value={i.detail ?? ""} onChange={(detail) => patch({ detail })} />
              <Field label="Preț (lei)" type="number" value={i.price ? String(i.price) : ""} onChange={(v) => patch({ price: Number(v) })} />
              <label className="adm-check">
                <input type="checkbox" checked={Boolean(i.payable)} onChange={(e) => patch({ payable: e.target.checked })} />
                Se poate plăti online
              </label>
            </>
          )}
        </ListEditor>
        <Lines label="Note sub tarife" rows={4} hint="Câte una pe rând." value={g.notes} onChange={(notes) => update({ notes })} />
      </section>
    );
  });
}

export function TeamEditor({ content, onChange }: Props) {
  return (
    <ListEditor
      items={content.team}
      onChange={(team) => onChange({ team })}
      blank={() => ({ name: "", role: "Instructor de dans", bio: "" })}
      addLabel="Adaugă persoană"
      title={(m) => m.name}
      subtitle={(m) => m.role}
    >
      {(m, patch) => (
        <>
          <Field label="Nume" value={m.name} onChange={(name) => patch({ name })} />
          <Field label="Rol" value={m.role} onChange={(role) => patch({ role })} />
          <Field label="Descriere" rows={7} value={m.bio} onChange={(bio) => patch({ bio })} />
        </>
      )}
    </ListEditor>
  );
}

export function ReviewsEditor({ content, onChange }: Props) {
  return (
    <ListEditor
      items={content.reviews}
      onChange={(reviews) => onChange({ reviews })}
      blank={() => ({ name: "", text: "" })}
      addLabel="Adaugă recenzie"
      title={(r) => r.name}
      subtitle={(r) => (r.google ? "★★★★★ Google · " : "") + (r.text.length > 70 ? `${r.text.slice(0, 70)}…` : r.text)}
      confirmDelete={(r) => `Ștergi recenzia de la „${r.name || "fără nume"}”?`}
    >
      {(r, patch) => (
        <>
          <Field label="Nume" value={r.name} onChange={(name) => patch({ name })} />
          <Field label="Text" rows={7} hint="Copiază textul exact cum l-a scris persoana." value={r.text} onChange={(text) => patch({ text })} />
          <label className="adm-check">
            <input type="checkbox" checked={Boolean(r.google)} onChange={(e) => patch({ google: e.target.checked })} />
            Recenzie de 5 stele de pe Google
          </label>
        </>
      )}
    </ListEditor>
  );
}
