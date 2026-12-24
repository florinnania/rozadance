// Conținutul fix al site-ului. Orarul, cursurile, tarifele și echipa stau în data.json și se modifică din /admin.
// Sursa: rozadance.ro (preluat în decembrie 2026). Textele sunt rescrise, faptele sunt cele de pe site.

import data from "./data.json";
import type { Content } from "@/lib/content";

export type { Course } from "@/lib/content";
export const { schedule, courses, priceGroups, team } = data as Content;

export const site = {
  name: "Roza Dance",
  tagline: "Școală de dans în Ștefan cel Mare, București",
  phone: "0729 068 455",
  phoneHref: "tel:+40729068455",
  email: "contact@rozadance.ro",
  address: "Strada Barbu Văcărescu nr. 11, Sector 2, București",
  directions:
    "Lângă Stadionul Dinamo, la aproximativ 2 minute de mers pe jos de metroul Ștefan cel Mare.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Strada+Barbu+V%C4%83c%C4%83rescu+11+Bucure%C8%99ti",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/roza.dance/" },
    { label: "Facebook", href: "https://www.facebook.com/rozadance.ro/" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UCl1k2RqSJO1xkywjx6YhJng" },
    { label: "Pinterest", href: "https://ro.pinterest.com/rozadancero/" },
    { label: "X / Twitter", href: "https://twitter.com/rozadancero" },
  ],
};

export const nav = [
  { href: "/cursuri", label: "Cursuri" },
  { href: "/program", label: "Program" },
  { href: "/tarife", label: "Tarife" },
  { href: "/echipa", label: "Echipa" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const styles = [
  {
    title: "Dansuri populare",
    dances: ["Hora", "Sârba", "Bătuta moldovenească", "Ungurica", "Brâul de la Făgăraș", "Geampara"],
  },
  {
    title: "Dansuri standard",
    dances: ["Vals lent", "Vals vienez", "Tango", "Tango argentinian", "Quickstep"],
  },
  {
    title: "Dansuri latino",
    dances: ["Salsa", "Bachata", "Samba", "Cha-cha", "Rumba", "Jive", "Paso doble"],
  },
];

export const services = [
  { title: "Cursuri pentru adulți", text: "Grupe pe niveluri, de la începători la avansați." },
  { title: "Cursuri pentru copii", text: "Grupe pentru copii între 4 și 12 ani." },
  { title: "Dansul mirilor", text: "Coregrafie făcută pentru voi și pentru melodia voastră." },
  { title: "Lecții private", text: "Program flexibil, ritm stabilit de tine." },
  { title: "Spectacole la evenimente", text: "Show-uri pentru nunți, botezuri, petreceri și corporate." },
  { title: "Ieșiri tematice", text: "Ieșiri în grup, cu temă, pentru cei care vor să danseze și în afara sălii." },
];

export const whyUs = [
  { title: "Creativitate", text: "Coregrafii gândite pentru fiecare grupă și fiecare eveniment." },
  { title: "Program flexibil", text: "Ore seara, după program, iar ședințele pierdute se pot recupera." },
  { title: "Experiență", text: "Instructori cu titluri naționale la dans sportiv." },
  { title: "Atmosferă bună", text: "Venim să ne distrăm, nu să fim perfecți din prima." },
];

export const shows = {
  types: ["Show latino", "Show anii '20", "Show standard"],
  tiers: [
    { pairs: "1 pereche", duration: "15 min", detail: "5 min spectacol + 10 min moment interactiv", price: 500 },
    { pairs: "2 perechi", duration: "20 min", detail: "10 min spectacol + 10 min moment interactiv", price: 1000 },
    { pairs: "3 perechi", duration: "20 min", detail: "10 min spectacol + 10 min moment interactiv", price: 1500 },
  ],
  note: "Reducere de 20% la orice spectacol dacă alegi și un pachet pentru dansul mirilor.",
};

export const about = {
  story:
    "Roza Dance este o afacere de familie. Mădălina și Dante au început să lucreze împreună în octombrie 2017, iar din parteneriatul lor a crescut școala.",
  mission:
    "Vrem să răspundem nevoilor oamenilor de azi, ale familiilor și ale persoanelor cu nevoi speciale prin mișcare, ritm și distracție. Minte sănătoasă în corp sănătos.",
};

export const posts = [
  {
    slug: "ce-dans-pot-avea-in-functie-de-rochie",
    title: "Ce dans poți avea în funcție de rochia aleasă?",
    date: "2019-12-05",
    excerpt: "Rochia de mireasă schimbă felul în care te miști. Iată la ce să fii atentă înainte de primul dans.",
    body: [
      "Rochia de mireasă nu e doar o alegere de stil: ea decide cât de liber te poți mișca la primul dans.",
      "Fustele foarte voluminoase îngreunează piruetele, pentru că materialul urmează rotația corpului cu o mică întârziere.",
      "Tulul ușor, fără crinolină, e comod, dar se poate încurca în picioarele tale sau ale partenerului.",
      "O trenă mică, care nu se poate detașa, se poate strânge în spate și sub picioare.",
      "Soluția practică: prinde fusta în câteva puncte cu ace de siguranță mari și ține câteva de rezervă în poșetă. Nu e cel mai elegant truc, dar îți dă libertate de mișcare.",
      "La repetițiile noastre poți exersa cu crinoline și voaluri de mai multe mărimi, ca să nu ai surprize în ziua nunții.",
    ],
  },
];
