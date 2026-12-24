# Roza Dance

Next.js + TypeScript. Orarul, cursurile, tarifele și echipa sunt în `content/data.json` și se modifică din `/admin`. Restul conținutului (contact, blog, spectacole) e în `content/site.ts`.

## Pornire locală

```bash
npm install
npm run dev
```

Deschide http://localhost:3000.

## Publicare pe Cloudflare Workers

Configurarea e în `wrangler.jsonc` și `open-next.config.ts` (adaptorul OpenNext).

```bash
npm run preview:cf     # build + rulare locală ca pe Cloudflare
npx wrangler login     # o singură dată
npm run deploy:cf      # build + publicare
```

1. Rulează `npm run deploy:cf`. Nu folosi direct `wrangler deploy`: sare peste popularea cache-ului.
2. În Cloudflare, la worker-ul `rozadance` → **Settings → Variables and Secrets**, adaugă `SITE_URL`, `NETOPIA_API_KEY`, `NETOPIA_POS_SIGNATURE`, `NETOPIA_PUBLIC_KEY` (cheile ca **Secret**) și, abia la plăți reale, `NETOPIA_LIVE=true`.
3. Pentru publicare automată la fiecare push pe `main`, adaugă în GitHub → **Settings → Secrets and variables → Actions**: `CLOUDFLARE_API_TOKEN` (șablonul „Edit Cloudflare Workers”) și `CLOUDFLARE_ACCOUNT_ID`. Fără ele, salvările din admin nu ajung pe site.
4. Adaugă domeniul `rozadance.ro` în Cloudflare, schimbă nameserverele la registrar, apoi leagă-l la worker din **Settings → Domains & Routes**.

Planul Free are limite de 100.000 de cereri/zi, 10 ms CPU per cerere și 3 MB (comprimat) pentru worker. Dacă nu ajung, planul plătit pornește de la 5 $/lună.

## Admin

La `/admin`, cu o singură parolă. Fiecare salvare e un commit în `content/data.json`, care pornește republicarea; pagina arată dacă a reușit.

Secrete necesare pe worker:

```bash
openssl rand -base64 24                 # generează parola (minimum 20 de caractere)
npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put GITHUB_TOKEN
```

`GITHUB_TOKEN` e un token GitHub „fine-grained”, doar pentru acest repo, cu **Contents: Read and write** și **Actions: Read**. Când expiră, adminul nu mai poate citi sau salva. Schimbarea parolei închide toate sesiunile.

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
