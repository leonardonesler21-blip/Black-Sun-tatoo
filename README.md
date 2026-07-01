# Black Sun Tattoo Studio — sito vetrina

Sito statico multipagina per lo studio di tatuaggi **Black Sun Tattoo Studio**
(Bolzano), costruito con [Astro](https://astro.build): nero e oro, tipografia
blackletter/gotica, galleria con lightbox, modulo contatti via Web3Forms, SEO
locale e dati strutturati `LocalBusiness`.

## Stack

- **Astro** (output statico) — multipagina, zero JS dove non serve
- Font self-hosted via `@fontsource` (UnifrakturCook, Oswald, Inter)
- Immagini ottimizzate automaticamente in AVIF/WebP + fallback JPG, responsive,
  lazy-loading (`astro:assets`)
- `@astrojs/sitemap` per `sitemap.xml` automatico
- Modulo contatti: [Web3Forms](https://web3forms.com) (gratuito, solo access key)

## Avvio in locale

Requisiti: Node.js 22+.

```bash
npm install
npm run dev
```

Il sito sarà disponibile su `http://localhost:4321`.

## Build di produzione

```bash
npm run build    # genera la build statica in dist/
npm run preview  # serve dist/ in locale per un controllo finale
```

## Configurare il modulo contatti (Web3Forms)

1. Crea un account gratuito su [web3forms.com](https://web3forms.com) e genera
   un *access key* legato al dominio del sito.
2. Copia `.env.example` in `.env`:
   ```bash
   cp .env.example .env
   ```
3. Inserisci la chiave in `.env`:
   ```
   PUBLIC_WEB3FORMS_KEY=la-tua-chiave
   ```
4. Sulla piattaforma di hosting scelta (Netlify/Vercel/Cloudflare Pages),
   imposta la stessa variabile d'ambiente `PUBLIC_WEB3FORMS_KEY` nelle
   impostazioni del progetto prima del deploy.

> Il prefisso `PUBLIC_` è richiesto da Astro: il modulo invia la richiesta via
> `fetch` direttamente dal browser, quindi la chiave deve finire nel bundle
> pubblico. È il funzionamento previsto da Web3Forms (la chiave si limita a
> un dominio autorizzato, non dà accesso a dati sensibili).

In alternativa, [Formspree](https://formspree.io) è una sostituzione diretta:
basta cambiare l'endpoint `fetch` in `src/components/ContactForm.astro`.

## Dominio e deploy

Il progetto è pronto per essere pubblicato gratuitamente su **Netlify**,
**Vercel** o **Cloudflare Pages** (build statica, nessun server richiesto).

- Build command: `npm run build`
- Output directory: `dist`

Prima del deploy:

1. Aggiorna `SITE_URL` in [astro.config.mjs](astro.config.mjs) con il dominio
   definitivo (oggi è un placeholder: `https://www.blacksuntattoostudio.it`).
2. Aggiorna l'URL della sitemap in [public/robots.txt](public/robots.txt) di
   conseguenza.
3. Imposta `PUBLIC_WEB3FORMS_KEY` nelle variabili d'ambiente della
   piattaforma di hosting.
4. Collega il dominio acquistato dal committente alle impostazioni del
   progetto sulla piattaforma scelta (operazione lato cliente, non richiede
   modifiche al codice).

## Da verificare prima del go-live

Il brief indicava alcuni dati come "da verificare" o incompleti. Sono già
inseriti nel sito (in `src/data/site.ts`, fonte unica per NAP/orari/servizi)
ma vanno confermati con il titolare prima della pubblicazione:

- **Indirizzo**: usato "Corso Libertà 22/A" — verificare rispetto
  all'alternativa raccolta "Via A. Locatelli 2"
- **Telefono / WhatsApp**: `+39 0471 181 1891`
- **Email**: `blacksun.bolzano@gmail.com`
- **Orari**: Lun–Ven 15:00–19:00, Sab 10:00–13:00, Dom chiuso
- **Nome titolare**: Nicola «El Tano»
- **Coordinate geografiche** in `src/data/site.ts` (`geo`): placeholder sul
  centro di Bolzano, da sostituire con quelle esatte della sede
- **P.IVA / ragione sociale**: mancante, segnato `[DA COMPLETARE]` in footer
  e privacy policy
- **Bio dello studio e dell'artista** in `src/pages/studio.astro`: segnate
  `[DA COMPLETARE]`, da scrivere con testi reali forniti dal cliente
- **Privacy policy** (`src/pages/privacy.astro`): bozza minima, da far
  rivedere a un consulente legale prima della pubblicazione

Tutti i placeholder sono cercabili nel codice con la stringa
`DA COMPLETARE` o `VERIFICARE`.

## Struttura del progetto

```
src/
  assets/         immagini sorgente (logo, foto lavori) — ottimizzate al build
  components/     Header, Footer, Gallery (+lightbox), ContactForm, JSON-LD...
  data/           site.ts (NAP, orari, servizi), gallery.ts (foto + alt text)
  layouts/        Layout.astro (head, meta, OG, skip link, film grain)
  pages/          index, portfolio, studio, servizi, contatti, privacy
  styles/         global.css (palette, font, componenti decorativi)
public/           favicon, icone, immagine Open Graph, robots.txt
```

## Aggiungere altre foto al portfolio

Aggiungi il file in `src/assets/img/work/`, poi aggiungi una voce in
`src/data/gallery.ts` con immagine, `alt` descrittivo e categoria. La griglia
e il lightbox si aggiornano automaticamente.

## Multilingua (IT/DE)

Il sito parte solo in italiano, ma il routing i18n di Astro è già
configurato in `astro.config.mjs` (`locales: ["it", "de"]`,
`defaultLocale: "it"`, IT senza prefisso). Per aggiungere il tedesco in
futuro:

1. Crea le pagine in `src/pages/de/` (stessa struttura di quelle IT).
2. Traduci i contenuti di `src/data/site.ts` e `src/data/gallery.ts` (alt
   text) per la versione tedesca, o crea varianti dedicate.
3. Aggiungi i tag `hreflang` nel `<head>` di `Layout.astro` quando esistono
   entrambe le versioni di una pagina.

## Performance, SEO e accessibilità — checklist

- [x] Immagini responsive in AVIF/WebP con fallback JPG, lazy-loading
- [x] Font self-hosted con `font-display: swap`
- [x] `sitemap.xml` generato automaticamente al build, `robots.txt` incluso
- [x] Meta title/description unici per pagina, Open Graph e Twitter Card
- [x] Dati strutturati `LocalBusiness`/`TattooParlor` (JSON-LD)
- [x] Favicon e touch-icon generati dal logo
- [x] Un solo `h1` per pagina, landmark semantici, skip link
- [x] Focus visibile, target touch ≥44px, navigazione da tastiera
- [x] `prefers-reduced-motion` rispettato (grana, reveal, scroll)
- [x] Contrasti colore verificati WCAG AA (testo secondario ≥5:1, corpo
      principale ≥17:1)

Prima del lancio: eseguire un audit Lighthouse reale sul dominio definitivo
(le metriche dipendono anche da hosting/CDN scelti dal cliente).
