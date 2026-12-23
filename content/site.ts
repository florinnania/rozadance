// Tot conținutul site-ului stă aici. Editezi acest fișier, nu componentele.
// Sursa: rozadance.ro (preluat în decembrie 2026). Textele sunt rescrise, faptele sunt cele de pe site.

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
  { href: "/despre-noi", label: "Despre noi" },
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

export type Course = {
  slug: string;
  title: string;
  short: string;
  audience: string;
  body: string[];
  facts?: { label: string; value: string }[];
  dances?: string[];
};

export const courses: Course[] = [
  {
    slug: "dansuri-de-societate",
    title: "Dansuri de societate",
    short: "Valsul, tangoul și eleganța sălii de bal.",
    audience: "Copii și adulți",
    body: [
      "Dansurile standard te învață ținuta, conducerea în pereche și plăcerea de a te mișca elegant pe muzică.",
      "Lucrăm atât în grupe, cât și individual, inclusiv pentru dansul mirilor și pentru evenimente.",
    ],
    dances: ["Vals lent", "Vals vienez", "Tango de societate", "Tango argentinian"],
  },
  {
    slug: "latino",
    title: "Grupe de latino",
    short: "Ritm, energie și mult zâmbet.",
    audience: "Copii și adulți",
    body: [
      "Dansurile latino sunt cel mai rapid drum spre o seară bună: pași de bază simpli, muzică pe care o recunoști și multă libertate.",
      "Grupa de Latino și Societate (nivel intermediar) combină ambele lumi.",
    ],
    dances: [
      "Salsa", "Bachata", "Samba", "Cha-cha", "Rumba", "Paso doble", "Jive",
      "Boogie woogie", "Charleston", "West coast swing", "Polka", "Country line",
    ],
  },
  {
    slug: "dansuri-populare",
    title: "Dansuri populare",
    short: "Peste 30 de dansuri, de la horă la sârbă.",
    audience: "Adulți, nivel începător, intermediar și avansat",
    body: [
      "Grupele de populare sunt pentru cei care vor să se simtă în largul lor la orice nuntă sau petrecere.",
      "Modulele de populare durează o lună.",
    ],
    dances: [
      "Hora", "Sârba", "Sârba-n doi", "Ungurica", "Bătuta moldovenească", "Brâul de la Făgăraș",
      "Brașoveanca", "Geampara", "Ghimpele", "Ofițereasca", "Pamporea", "Paidușca", "Sirtaki", "Hangul de la Cahul",
    ],
  },
  {
    slug: "copii",
    title: "Grupe pentru copii",
    short: "Mișcare, coordonare și lucru în echipă.",
    audience: "Copii între 4 și 12 ani",
    body: [
      "Copiii învață dansuri de societate, latino și populare, plus coregrafii tematice.",
      "Dansul îi ajută să lucreze în echipă și să-și dezvolte coordonarea și motricitatea.",
    ],
    facts: [{ label: "Ce aduc", value: "Haine sport, adidași sau balerini, o sticlă cu apă" }],
    dances: ["Cha-cha", "Jive", "Samba", "Vals lent", "Vals vienez", "Hora", "Sârba", "Ghimpele"],
  },
  {
    slug: "dansul-mirilor",
    title: "Dansul mirilor",
    short: "Primul vostru dans, exact cum vi-l imaginați.",
    audience: "Miri, nași și domnișoare de onoare",
    body: [
      "Vă ajutăm să alegeți melodia, de la piese clasice la cele din trend, și facem coregrafia după cum vă doriți.",
      "Scurtăm melodia sau facem un mix din mai multe piese. La repetiții aveți crinoline de mai multe mărimi și voaluri de diferite lungimi, ca să exersați cât mai aproape de ziua nunții.",
      "La finalul fiecărei ședințe primiți filmarea antrenamentului.",
    ],
    facts: [
      { label: "Bonus", value: "20% reducere la orice spectacol din secțiunea Evenimente" },
      { label: "Pachete", value: "Între 4 și 10 ședințe, vezi Tarife" },
    ],
  },
  {
    slug: "evenimente",
    title: "Evenimente",
    short: "Spectacole de dans pentru petrecerea ta.",
    audience: "Nunți, botezuri, aniversări, corporate și team-building",
    body: [
      "Aducem un moment artistic plus o parte interactivă în care invitații dansează cu noi.",
      "Putem crea și un spectacol personalizat. Prețul depinde de durată și de numărul de dansatori.",
    ],
    dances: ["Latino", "Rock and roll", "Standard", "Anii '20", "Cabaret", "Country", "Disco", "Populară"],
  },
  {
    slug: "pilates",
    title: "Pilates Mat / Circuit Training",
    short: "Spate sănătos, abdomen puternic.",
    audience: "Recomandat celor care stau mult pe scaun sau au o postură deficitară",
    body: [
      "Exerciții pe saltea, în circuite pentru anumite grupe musculare sau pentru tot corpul.",
      "Ajută coloana, întărește abdomenul și spatele, tonifiază picioarele și brațele și îmbunătățește respirația.",
    ],
    facts: [
      { label: "Durată", value: "50 de minute" },
      { label: "Grupă", value: "Între 4 și 10 persoane" },
      { label: "Ce aduci", value: "Un prosop" },
    ],
  },
  {
    slug: "zumba",
    title: "Zumba",
    short: "Fitness pe ritmuri latino.",
    audience: "Toate nivelurile, fără experiență necesară",
    body: [
      "Un antrenament de grup pe muzică latino și internațională, cu pași ușor de urmărit.",
      "Arzi calorii, crești rezistența și pleci acasă cu mai multă energie decât ai venit.",
    ],
  },
  {
    slug: "gimnastica",
    title: "Gimnastică pentru copii și adulți",
    short: "Baza oricărui sport.",
    audience: "Copii și adulți",
    body: [
      "Gimnastica dezvoltă viteza, rezistența, forța, echilibrul, îndemânarea și mobilitatea.",
      "Pentru copii, e fundația unei dezvoltări fizice armonioase și a oricărui alt sport.",
    ],
  },
  {
    slug: "shuffle",
    title: "Shuffle dance",
    short: "Printre primele cursuri de Shuffle din România.",
    audience: "Copii și adulți, de la începători la avansați",
    body: [
      "Shuffle-ul a pornit în anii '80 pe muzică electronică: pași de picioare repetați, pe accentul ritmului.",
      "Avem grupe de adulți la nivel începător, intermediar și avansat, plus Shuffle în grupa de copii.",
    ],
  },
  {
    slug: "commercial-dance",
    title: "Commercial dance & Hip Hop",
    short: "Coregrafii ca în videoclipuri.",
    audience: "Grupa de Hip Hop: 13+ ani, începători",
    body: [
      "Stilul din concerte, videoclipuri și filme, cu influențe din hip hop, jazz, locking, popping, breaking și krump.",
      "Dansăm pe piese cunoscute și înveți coregrafii pe care le poți folosi apoi oriunde.",
    ],
  },
];

export type ClassSlot = {
  time: string;
  title: string;
  level?: string;
  note?: string;
  course?: string; // slug din courses
};

// ATENȚIE: programul de pe site-ul vechi pare dintr-un an anterior (module cu start în septembrie/octombrie).
// Confirmă-l înainte de lansare.
export const schedule: { day: string; slots: ClassSlot[] }[] = [
  {
    day: "Luni",
    slots: [
      { time: "19:00–20:00", title: "Dansuri populare", level: "Începători", course: "dansuri-populare" },
      { time: "20:00–21:00", title: "Shuffle adulți", level: "Intermediar", note: "cu Ana", course: "shuffle" },
      { time: "21:00–22:00", title: "Shuffle adulți", level: "Începători", course: "shuffle" },
    ],
  },
  {
    day: "Marți",
    slots: [
      { time: "19:00–20:00", title: "Dansuri populare", level: "Avansați", course: "dansuri-populare" },
      { time: "20:00–21:00", title: "Shuffle adulți", level: "Intermediar", note: "cu Ana", course: "shuffle" },
    ],
  },
  {
    day: "Miercuri",
    slots: [
      { time: "18:00–19:00", title: "Grupa copii 8–12 ani", note: "Coregrafii tematice, Shuffle", course: "copii" },
      { time: "19:00–20:00", title: "Tribal Fusion / Belly Dance", note: "Sala 2" },
      { time: "19:00–20:00", title: "Shuffle adulți", level: "Avansați", course: "shuffle" },
      { time: "20:00–21:00", title: "Hip Hop 13+", level: "Începători", course: "commercial-dance" },
    ],
  },
  {
    day: "Joi",
    slots: [
      { time: "19:00–20:00", title: "Latino și Societate", level: "Intermediar", note: "Rock and roll, samba, tango argentinian, vals", course: "latino" },
      { time: "20:00–21:00", title: "Dansuri populare", level: "Începători", course: "dansuri-populare" },
    ],
  },
  {
    day: "Vineri",
    slots: [{ time: "18:00–19:00", title: "Step Dance Aerobic" }],
  },
];

export type PriceItem = {
  id: string;
  name: string;
  detail?: string;
  price: number; // lei
  payable?: boolean; // poate fi plătit online
};

export const priceGroups: { title: string; items: PriceItem[]; notes: string[] }[] = [
  {
    title: "Adulți, cursuri de grup",
    items: [
      { id: "ad-lunar", name: "Abonament lunar", detail: "8 ședințe", price: 350, payable: true },
      { id: "ad-12", name: "Abonament 12 ședințe", detail: "pe lună", price: 450, payable: true },
      { id: "ad-student", name: "Elevi / studenți", detail: "8 ședințe", price: 280, payable: true },
      { id: "ad-cuplu", name: "Abonament cuplu", detail: "8 ședințe fiecare", price: 550, payable: true },
      { id: "ad-part", name: "Part time", detail: "4 ședințe", price: 200, payable: true },
      { id: "ad-parinte", name: "Părinte + copil", detail: "8 ședințe", price: 300, payable: true },
      { id: "ad-sedinta", name: "Plata la ședință", detail: "o oră", price: 80, payable: true },
    ],
    notes: [
      "Abonamentul lunar e valabil 4 săptămâni.",
      "Ședințele pierdute nu se returnează, dar le poți recupera în altă grupă.",
      "Abonamentul Gold îți dă acces nelimitat la orice grupă, timp de o lună.",
    ],
  },
  {
    title: "Copii, cursuri de grup",
    items: [
      { id: "co-lunar", name: "Abonament lunar", detail: "8 ședințe", price: 300, payable: true },
      { id: "co-frati", name: "Abonament frați", detail: "8 ședințe fiecare", price: 400, payable: true },
      { id: "co-gim", name: "Gimnastică / balet", detail: "4 ședințe", price: 350, payable: true },
      { id: "co-sedinta", name: "Plata la ședință", detail: "o oră", price: 70, payable: true },
    ],
    notes: ["Ședințele pierdute se pot reprograma."],
  },
  {
    title: "Lecții private și dansul mirilor",
    items: [
      { id: "pr-4", name: "Pachet 4 ședințe", price: 800, payable: true },
      { id: "pr-5", name: "Pachet 5 ședințe", price: 900, payable: true },
      { id: "pr-6", name: "Pachet 6 ședințe", price: 1100, payable: true },
      { id: "pr-7", name: "Pachet 7 ședințe", price: 1200, payable: true },
      { id: "pr-8", name: "Pachet 8 ședințe", price: 1300, payable: true },
      { id: "pr-9", name: "Pachet 9 ședințe", price: 1400, payable: true },
      { id: "pr-10", name: "Pachet 10 ședințe", price: 1500, payable: true },
      { id: "pr-1", name: "O ședință", price: 350, payable: true },
      { id: "pr-rest", name: "Însoțire la restaurant", price: 400 },
    ],
    notes: [
      "Alegi orice pachet, în funcție de disponibilitate.",
      "Cavalerii și domnișoarele de onoare plătesc 10 lei de persoană și primesc o ședință gratuită la orice pachet.",
      "Ședințele se anulează sau se reprogramează telefonic cu cel puțin 24 de ore înainte.",
    ],
  },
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

export const team = [
  {
    name: "Mădălina Roza",
    role: "Instructor de dans",
    bio: "A început cu gimnastica artistică, a trecut prin gimnastică aerobică și dans modern, apoi a ajuns la dansul sportiv, care i-a devenit meserie. Are două titluri de campioană națională și un titlu de vicecampioană la Campionatul Național pe formații.",
  },
  {
    name: "Dante Roza",
    role: "Instructor de dans",
    bio: "Economist de formație. A descoperit dansul în liceu, într-un ansamblu de dansuri populare care a reprezentat școala și România la concursuri internaționale. A continuat cu dansul sportiv, la Constanța și apoi la București, și a devenit campion național la Campionatul Național pe Clase din 2008.",
  },
];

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
