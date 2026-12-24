"use client";

import { useId, useState } from "react";

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "time" | "number";
  rows?: number; // cu rows, câmpul devine textarea
  hint?: string;
};

export function Field({ label, value, onChange, type = "text", rows, hint }: FieldProps) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {rows ? (
        <textarea id={id} rows={rows} value={value} style={{ height: "auto" }} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input
          id={id}
          type={type}
          inputMode={type === "number" ? "numeric" : undefined}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {hint && <span className="muted adm-hint">{hint}</span>}
    </div>
  );
}

/** O listă de texte, editată câte unul pe rând. */
export function Lines({ value, onChange, ...rest }: { label: string; value?: string[]; onChange: (v: string[]) => void; rows: number; hint?: string }) {
  return <Field {...rest} value={(value ?? []).join("\n")} onChange={(v) => onChange(v ? v.split("\n") : [])} />;
}

type ListProps<T> = {
  items: T[];
  onChange: (items: T[]) => void;
  blank: () => NoInfer<T>;
  addLabel: string;
  title: (item: T) => string;
  subtitle?: (item: T) => string;
  confirmDelete?: (item: T) => string;
  sortable?: boolean;
  children: (item: T, patch: (changes: Partial<T>) => void) => React.ReactNode;
};

let counter = 0;
const newKey = () => ++counter;

export function ListEditor<T>({ items, onChange, blank, addLabel, title, subtitle, confirmDelete, sortable = true, children }: ListProps<T>) {
  // Chei stabile, ca elementele deschise să nu se amestece la mutare sau ștergere.
  const [keys, setKeys] = useState(() => items.map(newKey));
  const [added, setAdded] = useState<number | null>(null);

  function move(i: number, by: number) {
    const swap = <V,>(list: V[]) => {
      const copy = [...list];
      [copy[i], copy[i + by]] = [copy[i + by], copy[i]];
      return copy;
    };
    setKeys(swap(keys));
    onChange(swap(items));
  }

  function remove(i: number) {
    const item = items[i];
    if (!window.confirm(confirmDelete?.(item) ?? `Ștergi „${title(item) || "elementul"}”?`)) return;
    setKeys(keys.filter((_, x) => x !== i));
    onChange(items.filter((_, x) => x !== i));
  }

  function add() {
    const key = newKey();
    setAdded(key);
    setKeys([...keys, key]);
    onChange([...items, blank()]);
  }

  return (
    <div className="adm-list">
      {items.map((item, i) => (
        <details key={keys[i]} className="adm-item" open={keys[i] === added || undefined}>
          <summary>
            <span>
              <strong>{title(item) || "Element nou"}</strong>
              {subtitle?.(item) && <span className="muted">{subtitle(item)}</span>}
            </span>
          </summary>
          <div className="form">
            {children(item, (changes) => onChange(items.map((x, n) => (n === i ? { ...x, ...changes } : x))))}
            <div className="adm-actions">
              {sortable && (
                <>
                  <button type="button" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Mută mai sus">↑</button>
                  <button type="button" disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label="Mută mai jos">↓</button>
                </>
              )}
              <button type="button" className="adm-delete" onClick={() => remove(i)}>Șterge</button>
            </div>
          </div>
        </details>
      ))}
      <button type="button" className="adm-add" onClick={add}>+ {addLabel}</button>
    </div>
  );
}
