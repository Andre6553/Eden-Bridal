# AGENTS.md — Eden Bridal (Riaan)

**Read this file first** when you open this folder in Cursor on any PC. This project is
**self-contained** — you do not need Andre's full `Ai Projects` workspace or `_ABOUT-ME/`
folder on the new machine.

## What this project is

**Eden Bridal** — wedding dress boutique website in Mossel Bay, South Africa. Client web
design job. Folder name on disk: `Riaan` (client/project codename).

## Required reading (in order)

1. **`PROJECT.md`** — stack, file map, forms, deploy, design tokens, gown data, secrets,
   git remote, and decisions log.
2. **`NEW-PC-SETUP.md`** — if Andre moved this folder to a new PC.
3. **`.cursor/rules/`** — always-applied project rules (layout, design, workflow).

## Quick facts

| Item | Value |
|------|--------|
| Live stack | Static HTML + CSS + vanilla JS |
| Hosting | **Vercel** (`vercel.json`) |
| Forms (production) | **Web3Forms** free plan — `js/email-config.js` |
| Legacy API | `api/send-enquiry.js` + nodemailer (optional `vercel dev` only) |
| GitHub | `https://github.com/Andre6553/Eden-Bridal` |
| Boutique address | 90D Marsh str, Mosselbay |
| Fonts | Cormorant Garamond + Outfit (Google Fonts) |

## How Andre works with AI on this project

- **Edit files directly** in this folder — never ask him to copy/paste code.
- **Run commands yourself** (preview server, npm, vercel) when needed.
- **Desktop-first, mobile-ready** — see `.cursor/rules/mobile-desktop-layout.mdc`.
- **Never print secrets** — Web3Forms key and `.env.local` values stay out of chat.
- **Only commit when Andre asks** — client site; be careful with deploys.

## Local preview

From this folder:

```bash
npx --yes serve . -p 3456
```

Open `http://localhost:3456` — hard-refresh after CSS/JS changes.

## Scope

All edits stay inside this `Riaan` folder unless Andre explicitly asks otherwise.
