import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ContentError, parseContent } from "../lib/content.ts";
import { contentVersion } from "../lib/github.ts";
import { checkPassword, createSession, SESSION_SECONDS, validSession } from "../lib/admin-auth.ts";

const load = () => JSON.parse(readFileSync(new URL("../content/data.json", import.meta.url), "utf8"));
const plain = (v) => JSON.parse(JSON.stringify(v));

test("conținutul din repo e valid și rămâne neschimbat", () => {
  assert.deepEqual(plain(parseContent(load())), load());
});

test("versiunea nu depinde de formatare, dar se schimbă odată cu datele", () => {
  const c = load();
  assert.equal(contentVersion(parseContent(c)), contentVersion(c));
  c.priceGroups[0].items[0].price += 1;
  assert.notEqual(contentVersion(c), contentVersion(load()));
});

test("un curs nou primește adresă unică, fără să o ia pe a altuia", () => {
  const c = load();
  c.courses.unshift({ title: "Zumba", short: "x", audience: "x", body: ["x"] });
  const slugs = parseContent(c).courses.map((x) => x.slug);
  assert.equal(slugs[0], "zumba-2");
  assert.equal(new Set(slugs).size, slugs.length);
});

test("tarifele noi primesc id unic între grupe", () => {
  const c = load();
  for (const g of c.priceGroups) g.items.push({ name: "Ședință nouă", price: 10 });
  const ids = parseContent(c).priceGroups.flatMap((g) => g.items.map((i) => i.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.includes("sedinta-noua"));
});

test("cursul șters dispare din orar ca link, ora rămâne", () => {
  const c = load();
  c.courses = c.courses.filter((x) => x.slug !== "shuffle");
  const slots = parseContent(c).schedule.flatMap((d) => d.slots);
  assert.ok(slots.some((s) => s.title === "Shuffle adulți" && !s.course));
});

test("orele se sortează", () => {
  const c = load();
  c.schedule[0].slots.push({ time: "09:00–10:00", title: "Dimineața" });
  assert.equal(parseContent(c).schedule[0].slots[0].title, "Dimineața");
});

test("doar recenziile bifate sunt marcate ca fiind de pe Google", () => {
  const c = load();
  c.reviews = [{ name: "A", text: "x", google: true }, { name: "B", text: "y", google: false }, { name: "C", text: "z", google: "da" }];
  assert.deepEqual(plain(parseContent(c).reviews), [{ name: "A", text: "x", google: true }, { name: "B", text: "y" }, { name: "C", text: "z" }]);
});

test("datele greșite sunt refuzate", () => {
  const bad = [
    (c) => (c.priceGroups[0].items[0].price = 0),
    (c) => (c.priceGroups[0].items[0].price = 9.5),
    (c) => (c.priceGroups[0].items[0].price = "350"),
    (c) => (c.schedule[0].slots[0].time = "20:00–19:00"),
    (c) => (c.schedule[0].slots[0].time = "–"),
    (c) => (c.courses[0].slug = "../x"),
    (c) => (c.courses[1].slug = c.courses[0].slug),
    (c) => (c.courses = []),
    (c) => (c.team[0].name = "  "),
    (c) => delete c.team,
    (c) => delete c.reviews,
    (c) => (c.reviews[0].text = " "),
  ];
  for (const change of bad) {
    const c = load();
    change(c);
    assert.throws(() => parseContent(c), ContentError, change.toString());
  }
  assert.throws(() => parseContent(null));
});

test("parola și sesiunea", () => {
  process.env.ADMIN_PASSWORD = "o-parola-lunga-de-test-1234";
  assert.ok(checkPassword("o-parola-lunga-de-test-1234"));
  assert.ok(!checkPassword("alta"));
  assert.ok(!checkPassword(undefined));
  const token = createSession();
  assert.ok(validSession(token));
  assert.ok(!validSession(token, Date.now() + SESSION_SECONDS * 1000 + 1));
  const [exp, sig] = token.split(".");
  assert.ok(!validSession(`${Number(exp) + 1}.${sig}`));
  assert.ok(!validSession(undefined));
  process.env.ADMIN_PASSWORD = "alta-parola-lunga-de-test-5678";
  assert.ok(!validSession(token));
  process.env.ADMIN_PASSWORD = "scurta";
  assert.ok(!checkPassword("scurta"));
});
