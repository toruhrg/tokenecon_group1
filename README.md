# tokenecon_group1

Token Economics B, Keio University. Group 1 project: **Tsunagu (つなぐ)**, a token economy for fast and verifiable disaster-relief donations in Japan.

This repo holds the mock website (classroom prototype). Everything is simulated in the browser. All campaigns, organisations, wallets and transactions are fictional, and no real money is handled.

## Run it

```bash
npm install
npm run dev
```

## Checks (run before every commit)

```bash
npm run build
npm run test
npm run i18n:check
```

## Deploy

- **GitHub Pages:** pushing to `main` runs `.github/workflows/deploy.yml`. In the repo settings, set Pages > Source to "GitHub Actions". The site is served from `/tokenecon_group1/`.
- **Claude artifact:** `npm run build:artifact` writes one self-contained file, `dist-artifact/index.html`.

## Where things are

- `Plan MD file/`: the project brief, master plan and agent instructions.
- `src/config/brand.ts`: name, tickers, team placeholders and the site URL used by the QR code.
- `src/i18n/en.ts`, `src/i18n/ja.ts`: all interface text (EN/JA).
- `src/data/`: fictional demo data, plus real facts with their sources.
- `src/lib/`: trust game, valuation, Merkle proof, voting and audit rules, with unit tests.
- `src/pages/`: one file per page.
