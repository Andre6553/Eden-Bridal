# Project: Eden Bridal (Riaan)

> **Self-contained project.** AI: read `AGENTS.md` first, then this file. No parent
> `Ai Projects` workspace required on a new PC.

## What it is

Website for **Eden Bridal**, a wedding dress boutique in **Mossel Bay, Garden Route,
South Africa**. Built by **Andre van der Westhuizen** (Arline Photography) as a **client
web design** job — also proof of local business website work.

- **Brand:** Eden Bridal — curated wedding dresses, private fittings by appointment
- **Folder name:** `Riaan` (project codename; client contact context)
- **Address:** 90D Marsh str, Mosselbay (linked in site nav / Google Maps)
- **Status:** Active client site, deployed on Vercel

## Stack

| Layer | Tech |
|-------|------|
| Pages | Static HTML — no React/Vite build step |
| Styles | `css/styles.css` — custom properties, responsive breakpoints |
| Scripts | Vanilla JS modules via `<script>` tags |
| Forms (production) | **Web3Forms** — browser POST, free ~250/month |
| Forms (legacy) | `api/send-enquiry.js` — Vercel serverless + nodemailer + Gmail |
| Hosting | **Vercel** — `vercel.json`, `npm run deploy` |
| Repo | `https://github.com/Andre6553/Eden-Bridal` |

## File map

```
index.html              Home (hero, featured gowns)
gowns.html              Full gallery
new-arrivals.html       Latest dresses
gown.html               Dress detail + enquiry form
book-fitting.html       General fitting appointment
thank-you.html          Post-submit page

css/styles.css          All styles (desktop canonical + mobile @media)
js/site.js              Header, nav, search, contact modal (shared)
js/home.js              Home page
js/gowns-data.js        Loads Names/Names, probes images/dresses/N.jpg
js/gowns-page.js        Gallery page
js/gown-page.js         Detail + enquiry
js/new-arrivals-page.js New arrivals grid
js/book-fitting-page.js Fitting form
js/form-submit.js       Web3Forms submit helper (EdenForm)
js/email-config.js      Web3Forms key + recipient + optional publicSiteUrl

Names/Names             One dress name per line (line N = dress N)
images/dresses/         1.jpg, 2.jpg, … (numbered photos)
images/logo.png         Header logo
api/send-enquiry.js     Legacy nodemailer endpoint (optional)

.cursor/rules/          Cursor AI rules for this project only
AGENTS.md               AI entry point (read first)
NEW-PC-SETUP.md         Moving this folder to another PC
SETUP-EMAIL.md          Web3Forms setup notes
```

## Pages & behaviour

- **Search** — overlay search by gown name (`site.js` + `gowns-data.js`)
- **Contact** — header modal with phone/email/address
- **Gown grid** — 3 columns desktop → 2 (≤900px) → 1 (≤640px)
- **New arrivals** — last 4 dresses by image index (`NEW_ARRIVALS_SIZE` in `gowns-data.js`)

## Adding or updating gowns

1. Add photo: `images/dresses/<N>.jpg` (next number after highest existing)
2. Add name on line `<N>` in `Names/Names`
3. `gowns-data.js` auto-probes images up to `MAX_PROBE` (99) on load
4. Hard-refresh; bump CSS `?v=` in HTML if styles look cached

## Forms & email

### Production path (use this)

**Web3Forms** — configured in `js/email-config.js`:

- `web3formsAccessKey` — from [web3forms.com](https://web3forms.com/) (verified inbox)
- `recipientEmail` — where enquiries arrive
- `publicSiteUrl` — optional; when live, dress enquiries include a **photo link** in email
  (no file attachments on free plan)

Submit logic: `js/form-submit.js` → `https://api.web3forms.com/submit`

See `SETUP-EMAIL.md` for limits and testing.

### Legacy path (optional)

`api/send-enquiry.js` sends via Gmail + nodemailer with dress photo **attached** (base64).
Requires env vars in `.env.local` for `vercel dev` or in Vercel dashboard for production.
**Not required** if Web3Forms handles all enquiries.

## Secrets (never print in chat)

| Location | Contents |
|----------|----------|
| `js/email-config.js` | Web3Forms access key (committed — rotate if leaked) |
| `.env.local` | `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `RECIPIENT_EMAIL` (gitignored) |
| `.env.example` | Template for `.env.local` |

## Design system

- **Fonts:** Cormorant Garamond (display) + Outfit (UI/body) — Google Fonts
- **Mood:** Premium bridal, editorial, warm neutrals, foil-style logo treatment
- **Layout rule:** **Desktop (768px+) is canonical** — mobile rules only inside
  `@media (max-width: …)` blocks. See `.cursor/rules/mobile-desktop-layout.mdc`
- **Touch targets:** ≥40×40px on mobile; `clamp()` typography; no horizontal scroll
- **Cache bust:** CSS linked as `css/styles.css?v=N` — increment `N` after CSS changes

## Local development

```bash
npx --yes serve . -p 3456
# or
npm install && npm run dev   # vercel dev (needs .env.local for API email)
```

Preview: `http://localhost:3456`

## Deploy

```bash
npm run deploy    # vercel --prod
```

`vercel.json` rewrites `/api/*` to serverless functions.

## Business context (for copy & tone)

- Audience: brides in Mossel Bay / Garden Route
- Goal: book private fittings, enquire about specific gowns
- Tone: elegant, welcoming, unhurried — not salesy or generic template
- Andre's wider goal: this site demonstrates **web design as a service** for local businesses

## AI workflow on this project

1. Read `AGENTS.md` + this file + `.cursor/rules/`
2. Edit files in place; run local preview after layout changes
3. Match existing HTML/CSS/JS patterns — no framework migration unless asked
4. Test mobile (≤640px) and desktop (~1200px) after UI edits
5. Update **Decisions log** below when something important changes

## Decisions log

| Date | Decision |
|------|----------|
| 2026 | Web3Forms chosen for production forms — free, no server, works on static host |
| 2026 | `api/send-enquiry.js` kept as optional nodemailer path with photo attachments |
| 2026-07-13 | Project made **self-contained** — `AGENTS.md`, `NEW-PC-SETUP.md`, local `.cursor` rules for portable Cursor setup |

## Notes / client requests

- _Add client change requests and content updates here._
