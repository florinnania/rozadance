# Roza Dance (site nou)

Next.js + TypeScript. Tot conținutul (cursuri, program, tarife, echipă, blog) e în `content/site.ts`.

## Pornire locală

```bash
npm install
npm run dev
```

Deschide http://localhost:3000.

## Publicare pe Vercel

1. Urcă proiectul pe GitHub.
2. În Vercel: **Add New → Project**, alege repo-ul. Setările implicite merg.
3. Adaugă variabilele din `.env.example` în **Settings → Environment Variables**.
4. La **Settings → Domains** adaugi `rozadance.ro` și schimbi DNS-ul la registrar cum îți arată Vercel.

Site-ul încasează bani, deci e uz comercial: pe Vercel ai nevoie de planul Pro.

## Plăți NETOPIA

- `lib/netopia.ts`: clientul pentru API-ul v2 (doar `fetch` + `node:crypto`).
- `app/api/plati/start`: creează plata și întoarce linkul către pagina NETOPIA. Prețul se ia mereu de pe server.
- `app/api/plati/ipn`: NETOPIA anunță aici rezultatul. Se verifică semnătura, apoi comanda se marchează ca plătită.
- `app/plata`: formularul de plată.

Fără chei în `.env`, plata rulează în **mod demo** (nu se încasează nimic).

De făcut înainte de plăți reale:

- [ ] Cont de comerciant NETOPIA aprobat + testare în sandbox
- [ ] Verifică formatul cererilor și al răspunsului IPN în documentația oficială NETOPIA v2
- [ ] Bază de date pentru comenzi (de ex. Neon / Vercel Postgres): salvare „pending” la start, „paid” la IPN
- [ ] Email de confirmare (de ex. Resend)
- [ ] Pagini legale: Termeni și condiții, Politica de confidențialitate, ANPC/SOL (cerute de NETOPIA)

## De verificat în conținut

- Programul e preluat de pe site-ul vechi și pare dintr-un an anterior.
- Prețul abonamentului Gold nu apare pe site-ul vechi.
- Lipsesc pozele: adaugă-le în `public/` (echipă, săli, cursuri).
- Linkurile vechi (`/dansuri/...`) au redirect-uri permanente în `next.config.ts`.
