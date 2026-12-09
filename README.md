# AnleggTech AS – nettside

Firmasiden til AnleggTech AS på www.anleggtech.no, og salgsflaten for Notert, Notert Takst,
Mini5Planner (norsk og engelsk med guider, og åtte andre språk), SiteView360 (norsk på
/programvare, engelsk med guider og demotur) og nettsider.

## Teknikk

- React 18, TypeScript, Vite og React Router. CSS Modules, ingen UI-rammeverk
- Alle sider forhåndsrendres til statisk HTML ved bygging (se under)
- Vercel-funksjoner i `api/`: `contact.ts` (kontaktskjemaet, sender e-post med Resend) og
  `mini5planner-last-ned.ts` (sender nedlastingsknappene videre til GitHub-releasen)
- Vercel Web Analytics med egne hendelser (`track(...)`): Nedlasting, Kjøp Pro (Kjop Pro på
  språksidene), Kontakt sendt, Notert pilot, Notert Takst beta, Notert Takst innlogging,
  GitHub, Få tilbud, SiteView360 nedlasting, SiteView360 kjøp Pro og SiteView360 demo.
  «Kun nødvendige» i banneret stopper alt (`beforeSend` i `src/App.tsx`)
- Meta-pikselen (`src/lib/samtykke.ts`) lastes bare etter «Godta alle» i banneret. Den sender
  `PageView`, `Lead` når nedlastingslenka er sendt (`src/lib/lenkePaEpost.ts`), den egendefinerte
  `Nedlasting` og `InitiateCheckout` ved «Kjøp Pro», med `content_category` `siteview360` eller
  `mini5planner`. Valget endres fra bunnteksten. Testene står i `scripts/samtykke.test.mjs` og
  `scripts/lenke-pa-epost.test.mjs`

## Kommandoer

```bash
npm run dev       # utviklingsserver på http://localhost:5173 (uten forhåndsrendring)
npm test          # node --test scripts/*.test.mjs
npm run build     # typesjekk, klientbygg, SSR-bygg og forhåndsrendring til dist/
npm run preview   # serverer dist/ med de samme omskrivingene som vercel.json
npm run quality   # test + build, som i CI
```

CI (`.github/workflows`) kjører `npm ci`, `npm run quality` og `npm audit --audit-level=high`.

## Forhåndsrendering og 404

`npm run build` renderer rutene i `scripts/forhandsrender-ruter.json` til `dist/<rute>/index.html`
(forsiden til `dist/index.html`). `src/entry-server.tsx` bygges med `vite build --ssr`, og
`scripts/forhandsrender.mjs` fyller `index.html` med innholdet og med title, description,
canonical, delebilde, `hreflang` og JSON-LD fra `<Seo>` på hver side. I nettleseren tar React
over HTML-en med `hydrateRoot` (`src/main.tsx`).

Ukjente adresser treffer 404-siden (`src/pages/NotFound.tsx`), som skrives til `dist/404.html`
med `noindex`. `vercel.json` har ingen fang-alt-omskriving, så Vercel sender den med status 404.

Ny side:
1. Rute i `src/App.tsx` med `<Seo>` og én `<h1>`
2. Ruten i `scripts/forhandsrender-ruter.json`
3. Omskriving i `vercel.json` (`/ruten` → `/ruten/index.html`)
4. `<url>` i `public/sitemap.xml`

`npm test` feiler hvis en rute i `App.tsx` verken er forhåndsrendret eller omdirigert, eller
hvis den mangler i `vercel.json` eller sitemap. Omdirigeringer står i `redirects` i
`vercel.json` (og som `<Navigate>` i `App.tsx`).

## vercel.json

- `redirects`: gamle adresser (`/programvare/mini5planner`, `/en`, `/en/mini5planner/guides`,
  `/en/siteview360/guides`)
- `rewrites`: hver forhåndsrendret rute og `/portal/*`
- `headers`: sikkerhetshoder på alt, ett års buffer for `/assets/*`, `noindex` på
  `anleggtech-web.vercel.app`. Innramming er lov bare fra eget nettsted (`SAMEORIGIN`,
  `frame-ancestors 'self'`), fordi /en/siteview360 viser demoturen i `public/demo/` i en
  iframe. CSP-en som håndheves, styrer bare innramming, `base-uri`,
  `object-src` og skjemaer. Den fulle policyen ligger i `Content-Security-Policy-Report-Only`
  til konsollen er sett ren på produksjon
- `trailingSlash: false`

## Miljøvariabler (Vercel)

- `VITE_META_PIXEL_ID` – valgfri. Overstyrer piksel-ID-en `1190444550303764` ved bygging

- `RESEND_API_KEY` – påkrevd for kontaktskjemaet
- `GITHUB_TOKEN` – valgfri. Windows-nedlastingene (installasjonsfil og zip) slår opp filnavnet
  i GitHub-API-et, som uten token tillater 60 kall i timen per IP. Mac bruker en fast
  `releases/latest/download`-adresse

## Ny versjon av Mini5Planner

Oppdater `M5P_VERSION`, `M5P_RELEASE_DATE` og `M5P_SIZE_MB` i `src/lib/mini5planner.ts`
(versjon, dato og filstørrelser vises ved nedlastingsknappene og i JSON-LD), og `lastmod`
for Mini5Planner-sidene i `public/sitemap.xml`.

## Deploy

Vercel-prosjektet `anleggtech-web` bygger med `npm run build` og publiserer `dist/`.
