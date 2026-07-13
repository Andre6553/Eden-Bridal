# New PC setup — Eden Bridal (Riaan)

Use this checklist when moving **only this project** to another PC with Cursor.

## 1. Copy or clone the project

**Option A — Git (recommended)**

```bash
git clone https://github.com/Andre6553/Eden-Bridal.git Riaan
cd Riaan
```

**Option B — Copy the folder**

Copy the whole `Riaan` folder including:

- `.cursor/` (AI rules)
- `AGENTS.md`, `PROJECT.md`, this file
- `.git/` (if you want full history)
- `js/email-config.js` (Web3Forms key for live forms)

You can **skip** `node_modules/` — reinstall below.

## 2. Secrets (required for forms)

| File | Purpose |
|------|---------|
| `js/email-config.js` | Web3Forms access key + recipient email (used on live static site) |
| `.env.local` | Optional — only if testing `api/send-enquiry.js` via `vercel dev` |

Copy `.env.local` from the old PC if you use the nodemailer API path.  
If missing, copy `.env.example` → `.env.local` and fill in values on the old machine's backup.

**Never commit** `.env.local` (already in `.gitignore`).

## 3. Install tools

- [Cursor](https://cursor.com) — open **this folder** as the workspace (`File → Open Folder`)
- [Node.js](https://nodejs.org) LTS — for `npm` / `npx serve` / Vercel CLI
- [Git](https://git-scm.com) — if using clone/pull

```bash
npm install
```

## 4. Open in Cursor

Open the **`Riaan`** folder (not the parent `Ai Projects` folder).

Cursor will load:

- `AGENTS.md` — AI entry point
- `PROJECT.md` — full project context
- `.cursor/rules/*.mdc` — layout, design, workflow rules

**Chat history does not move** with the folder. `PROJECT.md` and notes in git are the memory.

## 5. Verify locally

```bash
npx --yes serve . -p 3456
```

- Home: `http://localhost:3456/`
- Gowns: `http://localhost:3456/gowns.html`
- Submit a test enquiry on a dress page (uses Web3Forms — check client inbox)

## 6. Deploy (Vercel)

If this PC should deploy:

```bash
npx vercel login
npx vercel link    # link to existing Eden Bridal project if prompted
npm run deploy
```

Vercel env vars (only if using nodemailer API): `GMAIL_USER`, `GMAIL_APP_PASSWORD`,
`RECIPIENT_EMAIL` — set in Vercel dashboard, not in git.

Production forms use **Web3Forms** from the browser — no server env needed for that path.

## 7. Optional — Andre's global Cursor rules

This project is **self-contained**. You do **not** need:

- `C:\Users\User\Ai Projects\_ABOUT-ME\`
- `C:\Users\User\Ai Projects\AGENTS.md`
- `C:\Users\User\.cursor\rules\`

If you want the same global habits on the new PC, copy Andre's `.cursor\rules\` from the old
machine separately — optional for Eden Bridal work.

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Forms say "not set up" | Add Web3Forms key in `js/email-config.js` |
| No dress images | Add `images/dresses/1.jpg`, `2.jpg`, … and names in `Names/Names` |
| Styles look stale | Hard-refresh (`Ctrl+F5`) or bump `?v=` on CSS link in HTML |
| `vercel dev` email fails | Check `.env.local` or use Web3Forms path instead |
