// Forma și validarea conținutului editabil din /admin (content/data.json).
// Tot ce trece de aici ajunge în build, deci datele greșite trebuie oprite înainte de commit.

export type ClassSlot = { time: string; title: string; level?: string; note?: string; course?: string };
export type Day = { day: string; slots: ClassSlot[] };
export type Course = {
  slug: string;
  title: string;
  short: string;
  audience: string;
  body: string[];
  facts?: { label: string; value: string }[];
  dances?: string[];
};
export type PriceItem = { id: string; name: string; detail?: string; price: number; payable?: boolean };
export type PriceGroup = { title: string; items: PriceItem[]; notes: string[] };
export type Member = { name: string; role: string; bio: string };
export type Review = { name: string; text: string; google?: boolean }; // google: recenzie de 5 stele de pe Google
export type Content = { schedule: Day[]; courses: Course[]; priceGroups: PriceGroup[]; team: Member[]; reviews: Review[] };

export const DAYS = ["Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă", "Duminică"];

export class ContentError extends Error {}

type Obj = Record<string, unknown>;

const fail = (message: string): never => {
  throw new ContentError(message);
};
const obj = (v: unknown, where: string): Obj =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as Obj) : fail(`${where}: date invalide.`);
const list = (v: unknown, where: string, max = 100): unknown[] => {
  if (!Array.isArray(v)) return fail(`${where}: date invalide.`);
  return v.length > max ? fail(`${where}: cel mult ${max} elemente.`) : v;
};
const optional = (v: unknown, where: string, max = 200): string | undefined => {
  if (v === undefined || v === null) return undefined;
  if (typeof v !== "string") return fail(`${where}: text invalid.`);
  const text = v.trim();
  return text.length > max ? fail(`${where}: cel mult ${max} de caractere.`) : text || undefined;
};
const required = (v: unknown, where: string, max = 200): string =>
  optional(v, where, max) ?? fail(`${where}: câmp obligatoriu.`);
const texts = (v: unknown, where: string, max = 200): string[] =>
  list(v ?? [], where).map((t) => optional(t, where, max)).filter((t): t is string => Boolean(t));

export const slugify = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

// Păstrează id-ul existent; pentru elementele noi generează unul din nume.
function takeId(value: unknown, name: string, used: Set<string>, where: string): string {
  const existing = optional(value, where);
  if (existing) {
    if (!/^[a-z0-9-]+$/.test(existing)) fail(`${where}: identificator invalid.`);
    if (used.has(existing)) fail(`${where}: identificator duplicat.`);
    used.add(existing);
    return existing;
  }
  const base = slugify(name) || "element";
  let id = base;
  for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
  used.add(id);
  return id;
}

// Id-urile existente se rezervă întâi, ca un element nou să nu le ia locul.
function assignIds(items: Obj[], key: string, nameKey: string, where: string, used = new Set<string>()): string[] {
  const ids: string[] = [];
  for (const pass of [true, false]) {
    items.forEach((item, i) => {
      if (Boolean(item[key]) === pass) ids[i] = takeId(item[key], String(item[nameKey] ?? ""), used, where);
    });
  }
  return ids;
}

const TIME = /^([01]\d|2[0-3]):[0-5]\d–([01]\d|2[0-3]):[0-5]\d$/;

/** Curăță și validează datele primite; aruncă ContentError cu un mesaj pentru utilizator. */
export function parseContent(input: unknown): Content {
  const root = obj(input, "Conținut");

  const rawCourses = list(root.courses, "Cursuri").map((c) => obj(c, "Cursuri"));
  if (!rawCourses.length) fail("Trebuie să rămână cel puțin un curs.");
  const slugs = assignIds(rawCourses, "slug", "title", "Cursuri");
  const courses = rawCourses.map((c, i): Course => {
    const title = required(c.title, "Curs, nume");
    const at = `Cursul „${title}”`;
    const body = texts(c.body, `${at}, descriere`, 3000);
    if (!body.length) fail(`${at}: lipsește descrierea.`);
    const facts = list(c.facts ?? [], at).map((f) => {
      const fact = obj(f, at);
      return { label: required(fact.label, `${at}, detaliu`), value: required(fact.value, `${at}, detaliu`, 500) };
    });
    const dances = texts(c.dances, `${at}, dansuri`);
    return {
      slug: slugs[i],
      title,
      short: required(c.short, `${at}, descriere scurtă`, 300),
      audience: required(c.audience, `${at}, pentru cine`, 300),
      body,
      ...(facts.length ? { facts } : {}),
      ...(dances.length ? { dances } : {}),
    };
  });

  const rawDays = list(root.schedule, "Orar").map((d) => obj(d, "Orar"));
  const schedule = DAYS.map((day): Day => {
    const slots = list(rawDays.find((d) => d.day === day)?.slots ?? [], day).map((s): ClassSlot => {
      const slot = obj(s, day);
      const title = required(slot.title, `${day}, numele grupei`);
      const time = required(slot.time, `${day}, „${title}”, ora`);
      if (!TIME.test(time)) fail(`${day}, „${title}”: completează ora de început și de sfârșit.`);
      const [start, end] = time.split("–");
      if (start >= end) fail(`${day}, „${title}”: ora de sfârșit trebuie să fie după cea de început.`);
      const course = optional(slot.course, `${day}, cursul`);
      return {
        time,
        title,
        level: optional(slot.level, `${day}, nivel`),
        note: optional(slot.note, `${day}, notă`),
        // Un curs șters lasă ora în orar, dar fără link.
        course: course && slugs.includes(course) ? course : undefined,
      };
    });
    return { day, slots: slots.sort((a, b) => a.time.localeCompare(b.time)) };
  });

  const rawGroups = list(root.priceGroups, "Tarife", 20).map((g) => obj(g, "Tarife"));
  if (!rawGroups.length) fail("Tarife: date invalide.");
  const usedIds = new Set<string>();
  const rawItems = rawGroups.map((g) => list(g.items, "Tarife").map((i) => obj(i, "Tarife")));
  const flatIds = assignIds(rawItems.flat(), "id", "name", "Tarife", usedIds);
  let next = 0;
  const priceGroups = rawGroups.map((g, gi): PriceGroup => ({
    title: required(g.title, "Tarife, titlu"),
    items: rawItems[gi].map((item): PriceItem => {
      const name = required(item.name, "Tarife, nume");
      const price = item.price;
      if (typeof price !== "number" || !Number.isInteger(price) || price < 1 || price > 100000) {
        return fail(`„${name}”: prețul trebuie să fie un număr întreg între 1 și 100000 lei.`);
      }
      return {
        id: flatIds[next++],
        name,
        detail: optional(item.detail, `„${name}”, detalii`),
        price,
        ...(item.payable === true ? { payable: true } : {}),
      };
    }),
    notes: texts(g.notes, "Tarife, note", 500),
  }));

  const team = list(root.team, "Echipa").map((m): Member => {
    const member = obj(m, "Echipa");
    const name = required(member.name, "Echipa, nume");
    return {
      name,
      role: required(member.role, `${name}, rol`),
      bio: required(member.bio, `${name}, descriere`, 3000),
    };
  });

  const reviews = list(root.reviews, "Recenzii").map((r): Review => {
    const review = obj(r, "Recenzii");
    const name = required(review.name, "Recenzii, nume");
    return {
      name,
      text: required(review.text, `Recenzia de la ${name}, text`, 4000),
      ...(review.google === true ? { google: true } : {}),
    };
  });

  return { schedule, courses, priceGroups, team, reviews };
}
