# CLAUDE.md: tokenecon_group1

## What this repo is
This repo is a mock website (classroom prototype) for Group 1 in Keio's "Token Economy Theories and Applications B" (Fukuhara sensei and Nakatsuma sensei).

- **What it shows:** our token economy for **transparent disaster-relief donations in Japan**.
- **Working name:** **Tsunagu (つなぐ)**. Change it in one place: `src/config/brand.ts`.
- **When it is used:** it is presented at the mid-term (7 minutes, from Dec 8, 2026), and classmates open it on their phones from a QR code.

Read these before starting any task:
- `docs/PROJECT_BRIEF.md`: the source of truth for content (problem, mechanism, numbers, sources). Do not contradict it.
- `docs/MASTER_PLAN.md`: pages, phases, data model, acceptance checks.

## Hard rules
1. **Mock only.** There is no real blockchain, wallet, payment, login or backend. Everything is simulated in the browser: wallet, escrow, stakes, SBT badges, ZK checks and transactions. Hashes should be real SHA-256 values from the Web Crypto API, so the demos feel genuine.
2. **Facts.**
   - Only use real-world statistics that appear in `docs/PROJECT_BRIEF.md`, and always show their source link on the page.
   - Never invent a statistic.
   - All campaign, NPO, wallet, validator and transaction data is fictional and labelled "Demo data / デモデータ".
3. **No imitation of real organisations.**
   - Demo campaigns use fictional NPO names, fictional towns and generic icons.
   - Never use real logos or branding. That includes the Red Cross, JPYC's logo and any NPO.
   - Real organisations may be *named* only when citing a fact or in the "existing solutions" comparison.
4. **Bilingual (EN/JA toggle).**
   - Every user-facing string goes through `t('key')`, with values in `src/i18n/en.ts` and `src/i18n/ja.ts`. No copy is hard-coded in components.
   - `npm run i18n:check` must report no missing keys in either language.
   - The language choice persists in localStorage. Default is English. Japanese uses natural です・ます調.
5. **Mobile first.** Classmates scan a QR code, so every page must work at 375px wide, with tap targets of at least 44px. Use large, readable text, because elderly donors are part of the story.
6. **Copy style.** Write plain English, like an undergraduate economics student, and **do not use em dashes** (use commas, colons or full stops instead). Keep each paragraph short.
7. **Always deployable.**
   - `npm run build`, `npm run test` and `npm run i18n:check` must pass before every commit.
   - GitHub Pages serves the site from `/tokenecon_group1/`, so set `base` in `vite.config.ts`.
   - Use `HashRouter` so deep links do not 404 on Pages.
8. **Check docs, don't guess.** If you are not sure of a library's current API (Tailwind v4, react-router, recharts, qrcode.react), check its official docs first.
9. **Small, clear commits** after each phase. Do not add dependencies beyond the stack below without saying why.
10. **Disclaimer.** The footer on every page reads: "Classroom prototype for a Keio University course. All campaigns, organisations, wallets and transactions are fictional. No real money is handled."

## Stack
- Vite + React + TypeScript
- Tailwind CSS v4 through the official `@tailwindcss/vite` plugin: `@import "tailwindcss";` in `src/index.css`, with theme tokens set via `@theme`. No `tailwind.config.js` or PostCSS config is needed.
- `react-router` with `HashRouter`
- `recharts` for charts
- `qrcode.react` for the QR page
- Web Crypto API (`crypto.subtle.digest('SHA-256', ...)`) for hashes
- State: React context + `useReducer`, persisted to localStorage, with a visible "Reset demo" button
- Tests: `vitest` for everything in `src/lib/`
- Deploy: a GitHub Actions workflow to GitHub Pages, following the official Vite guide (https://vite.dev/guide/static-deploy). Set the repo's Settings > Pages > Source to "GitHub Actions".

## Folder layout
```
src/
  config/brand.ts        name, token tickers, colours, repo URL
  i18n/en.ts, ja.ts, I18nProvider.tsx, useT.ts
  data/                  fictional demo data (campaigns, npos, validators, proposals, certificates, sources)
  lib/economics.ts       trust game + valuation formulas (pure, unit tested)
  lib/merkle.ts          SHA-256 Merkle tree + membership proof (pure, unit tested)
  lib/hash.ts            sha256Hex helper, fake address/tx helpers
  state/DemoStore.tsx    demo state (donations, tranche status, scores) + reset
  components/            Layout, Nav, LangToggle, Footer, SourceNote, StatCard, Badge, Timeline, FlowDiagram ...
  pages/                 one file per route (see MASTER_PLAN)
scripts/i18n-check.ts
docs/
```

## Course definitions to keep consistent
- **Token value** ≈ utility token value + governance (platform) token value. (Lecture "Token Design / Privacy Tech", slide 3)
- **Utility token value:** `p = (D × s) / (M* × f × V)`. Here `f` is one minus the share of tokens held in reserve or staked, and `V` is the inverse of the average holding period.
- **Platform (governance) value:** the income approach, i.e. the present value of future cash flows, `profit / r`, discounted back to today with `(1 + r)^n`.
- **Trust game deterrence:** the NPO delivers if and only if `p_detect × (S + R) ≥ 0.9 × T`.
  - `T` = tranche size in escrow.
  - `S` = NPO stake.
  - `R` = future value lost when its SBT reputation falls.
  - `0.9 × T` is the extra gain from diverting instead of delivering. Payoffs per ¥100: deliver gives the NPO +10, divert gives it +100.
