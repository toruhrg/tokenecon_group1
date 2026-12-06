# Master plan: Tsunagu mock website (tokenecon_group1)

**Deadline:** mid-term presentation, Tue Dec 8, 2026, 9:00 (presentation order may push Group 1 to Dec 15, but be ready for Dec 8).

**Goal:** a polished, mobile-friendly, bilingual (EN/JA) mock website that walks the class through our token economy in 7 minutes, opened by QR code.

**How to use this file:**
- Paste each phase's prompt into Claude Code in order.
- After each phase, check the "Done when" list, then commit and push. GitHub Pages redeploys automatically.
- If time runs short, skip items marked SHOULD or COULD, never MUST.

---

## 0. Before you start (5 minutes, by hand)
1. Put `CLAUDE.md` in the repo root, and `PROJECT_BRIEF.md` and `MASTER_PLAN.md` in `docs/`. If you want the AI agent phase, also put `relief-audit-agent/SKILL.md` in `.claude/skills/`.
2. On GitHub, open the repo, then Settings > Pages > Build and deployment > Source, and choose **GitHub Actions**.
3. If the repo name is not `tokenecon_group1`, change `base` in the Phase 1 prompt to match.

---

## 1. Site map
Each page is tagged with the white paper section it covers, and with MUST, SHOULD or COULD.

| Route | Page | White paper section | Priority |
|---|---|---|---|
| `/` | Home | Problem (hook) | MUST |
| `/problem` | Problem and market failure + interactive trust game | 1. Problem | MUST |
| `/how-it-works` | Mechanism flow (8 steps) + architecture | 2 and 3 | MUST |
| `/campaigns` | Campaign marketplace (3 fictional campaigns) | Market design | MUST |
| `/campaigns/:id` | Campaign detail: tranches, escrow, validators, AI flag, ZK check, tx log | Mechanism in action | MUST |
| `/donate/:id` | Simulated donation flow | Market design (hassles) | MUST |
| `/compare` | Existing solutions vs Tsunagu (professor's task) | Originality | MUST |
| `/token` | Token design, allocation, valuation calculator | 2. Token design | MUST |
| `/governance` | DAO: scope, voting scheme, depth, efficiency + mock proposals | Mechanical design | MUST |
| `/roadmap` | Roadmap + risks | 4 and 6 | MUST |
| `/verify` | ZK / Merkle demo + AI audit agent panel | Technology | SHOULD |
| `/npo` | NPO dashboard (stake, claim milestone, badge) | Supply side | SHOULD |
| `/about` | Team, course, glossary, sources, QR code | 5. Team | MUST (QR), SHOULD (rest) |

**Navigation:**
- **Header:** logo, Problem, How it works, Campaigns, Token, Governance, More (Compare, Verify, NPO, Roadmap, About), the EN/JA toggle and a "Demo data" pill.
- **Mobile:** a hamburger menu.
- **Every page:** a "Next →" link at the bottom that follows the presentation order: Home → Problem → Compare → How it works → Campaign detail → Donate → Verify → Token → Governance → Roadmap.

---

## 2. Page specifications

### Home `/`
- **Hero:** "Disaster relief that is fast **and** verifiable." / 「速くて、確かめられる災害支援。」
- **Subtitle:** one line on 義援金 (trusted but slow) vs 支援金 (fast but unverifiable).
- **Three stat cards with sources:**
  - about 15% of Tohoku 義援金 reached victims after 3 months
  - 74.1% uneasy about how donations are used
  - Noto: ¥78.3bn in Ishikawa's 義援金 accounts
- **Buttons:** "See the problem" and "Try a demo donation".
- **"How it works in 4 icons" strip:** Escrow → AI + validators check → ZK proof → Trust Badge.

### Problem `/problem`
- **Section A, Two channels:** a side-by-side comparison card, 義援金 vs 支援金 (speed, verifiability, who decides).
- **Section B, Market failure:** adverse selection (before giving) + moral hazard (after giving), Hansmann's "contract failure". Two short cards.
- **Section C, Interactive trust game** (MUST, this is the economics centrepiece):
  - A game tree or payoff table with (donor, NPO) payoffs: (0,0), (+20,+10), (-100,+100).
  - **Sliders:** detection probability p (0 to 1), stake S (0 to 200), number of tranches (1, 2, 4, 5 → T = 100, 50, 25, 20) and reputation value R (0 to 100).
  - **Live output:** the NPO's best reply (Deliver / Divert), the donor's best reply (Give / Don't give), the equilibrium highlighted, and the inequality `p × (S + R) ≥ 0.9 × T` with numbers filled in.
  - **Preset buttons:**
    - "No tools" (T = 100, S = 0, R = 0): Divert / Don't give.
    - "Ledger only" (p = 0.5, S = 0, R = 30): still Divert.
    - "Tsunagu" (4 tranches, p = 0.5, S = 45): Deliver / Give.
  - **Caption:** "Under-giving is the equilibrium, not a mistake. Tranches + stakes flip it."
- **Section D, Facts table:** all facts from PROJECT_BRIEF section 3, with source links.

### Compare `/compare`
- A table or cards comparing Gitcoin, Alice, WFP Building Blocks, the Japanese channels and Tsunagu.
- **Columns:** Fast? / Verifiable delivery? / Cost to cheating? / Victim privacy? / Reputation across disasters? / Japan disaster fit? Use ✓, △ and ✗ with a tooltip explaining each mark.
- Below the table: the "Four things still unsolved" cards (PROJECT_BRIEF section 5).

### How it works `/how-it-works`
- **An 8-step vertical flow diagram** (PROJECT_BRIEF section 6). Each step has an icon, a short explanation, "who acts" (Donor / NPO / AI agent / Validator / City / Contract) and the contract function it calls. Build it with HTML/SVG, no image files.
- **Architecture box:** the layers used, out of the 7 layers from Lecture 4:
  - L2/chain: Polygon PoS
  - smart contracts: escrow, Trust Badge, ZK verifier
  - wallet: embedded wallet / yen on-ramp
  - oracle: validators + AI agent
  - storage: evidence on IPFS, hashes on chain
  - identity: SBT
- **A collapsible "Contract interfaces"** code block listing the functions.

### Campaigns `/campaigns`
- 3 fictional campaign cards (PROJECT_BRIEF section 12).
- **Each card shows:**
  - NPO name, Trust Badge level (1 to 5)
  - raised / goal in JPYC, with a progress bar
  - tranches released (for example 2/4)
  - NPO stake in TSG
  - a "Demo data" label
- **Filters:** All / Food / Housing / Elderly care.
- **Top banner:** the fictional disaster: "Demo scenario: M7.1 earthquake, Minami-Sora region (fictional)".

### Campaign detail `/campaigns/:id`
- Header with the NPO, the badge, and stake and escrow balances.
- **Tranche timeline (4 steps).** Each step shows its status, milestone text, evidence hash, AI risk score, validator approvals (✓✓·) and a ZK check badge.
- **The flagged tranche (Hidamari, tranche 3):**
  - shows "AI agent flagged: duplicate invoice #A-1042"
  - the user can click "Run validator review", which animates 3 validator votes and then marks the tranche Released
  - the NPO's badge score ticks up (stored in demo state)
- **Flow chart:** Donors → Escrow → NPO → Vendors / Beneficiaries, with amounts. Use recharts or a simple SVG flow.
- **Transaction log:** a table of mock tx hashes (real SHA-256 of the tx data), short addresses and timestamps.
- A "Donate to this campaign" button.

### Donate `/donate/:id` (simulated)
1. Choose an amount (¥1,000 / ¥5,000 / ¥10,000 / custom).
2. Choose a payment method: "Yen (bank/card, converted to JPYC)" or "JPYC wallet". Both are simulated.
3. "Connect wallet" shows a fake address, created from a random seed hashed with SHA-256.
4. Confirm. A short animation shows: yen → JPYC → escrow contract.
5. **Receipt:**
   - the tx hash
   - "Your ¥X is in escrow; it will be released in 4 tranches only after checks"
   - a non-transferable donation receipt badge
   - a "Track my donation" link
- The donation updates the campaign's raised amount in demo state.

### Token `/token`
- **The three assets** as cards (JPYC, TSG, Trust Badge), with role and type.
- **TSG allocation:** a pie chart (recharts) plus a table with vesting notes.
- **"Why donors never hold TSG"** callout: no velocity or volatility risk for donations.
- **Valuation calculator** (MUST):
  - **Inputs:** D, s, M*, f, V, discount rate r, years to target n, fee rate, margin. Defaults come from PROJECT_BRIEF section 8.
  - **Outputs:**
    - Y = D × s
    - utility value in the target year, and per token
    - utility PV
    - platform PV
    - total PV, and per token
  - Show each formula with the numbers substituted.
  - **Scenario buttons:** Low / Base / High / Quiet year.
  - **"Professor's example" button:** loads the EY recruiting-DAO numbers and shows ≈ ¥41.7bn. This proves the calculator matches the lecture.
- **Causal loop diagram** (SHOULD, SVG). It follows Lecture 6 (variables, arrows, signs, loops).
  - **R1 (reinforcing):** verified delivery → Trust Badge ↑ → donor trust ↑ → donations ↑ → more campaigns → more verified delivery.
  - **B1 (balancing):** TSG price ↑ → cost of staking ↑ → fewer small NPOs → fewer campaigns, which the stake support fund dampens.

### Governance `/governance`
- **Four cards:** Scope, Voting scheme, Depth, Efficiency (PROJECT_BRIEF section 9).
- **A "Why trust members?" list.**
- **Lesson from Optimism** callout (Citizens' House paused for low participation).
- **Mock proposals list** (3 items), each with a status and a tally bar:
  1. "Raise stake ratio from 1.8× to 2.0× of tranche" (optimistic approval, 6% veto so far, passes in 3 days)
  2. "Approve validator: Minami-Sora 社協 staff member" (approval voting)
  3. "Emergency Council released 2,000,000 TSG from reserve, ratify?" (ratification vote)
- **SHOULD:** a "Try voting rules" mini-widget that uses Lecture 6's 9-voter example (4: A>C>B, 3: B>C>A, 2: C>B>A) and shows that majority → A, Borda → C, runoff → B. Point: the rule changes the winner, so we chose approval voting for validator elections.

### Verify `/verify` (SHOULD)
- **ZK / Merkle demo:**
  - **Step 1:** the city's list of 8 fictional 罹災証明書 IDs is hashed into a Merkle tree, and the root is shown (the only thing on chain).
  - **Step 2:** pick a certificate. Show the Merkle path (the sibling hashes) and verify it with real SHA-256.
  - **Step 3:** tamper with one character and watch the verification fail (Lecture 4's hash demo).
  - **Note:** "Simplified: a real system wraps this check in a zk-SNARK (Semaphore-style group membership) so even the leaf is hidden; the verifier only learns 'yes'."
- **AI audit agent panel:**
  - Pick a tranche's mock evidence (a receipts list).
  - Click "Run AI audit". Simulated rule-based checks run:
    - sum of receipts vs claim
    - duplicate invoice numbers
    - vendor not on the approved list
    - payout to a wallet linked to NPO staff
  - The output is a risk score (0 to 100) and a short report.
  - **Label:** "Rules simulated in the browser; in our final version, this is a Claude skill (relief-audit-agent)."

### NPO dashboard `/npo` (SHOULD)
- Role switch: "View as NPO: Kizuna Care Link".
- **Actions:**
  - post a stake, with a slider showing the required stake from `0.9 × T / p`
  - apply to the stake support fund
  - claim a milestone and upload evidence (hashes the filename and text you enter)
  - see the Trust Badge progress to the next level

### Roadmap `/roadmap`
- A timeline from PROJECT_BRIEF section 10.
- A risks table from section 11, with risk, response and owner (team role).

### About `/about`
- Team: 5 members, with names and roles as placeholders in `src/config/brand.ts`.
- Course: "Keio University, Token Economy Theories and Applications B".
- Glossary from section 13.
- All sources.
- **QR code** for the deployed URL, large and printable. Add an `/about#qr` anchor so it can be shown full screen on presentation day.

---

## 3. Data model (`src/data/`, TypeScript, typed)
```ts
type Lang = 'en' | 'ja';
type L10n = { en: string; ja: string };

interface Npo { id: string; name: L10n; badgeLevel: 1|2|3|4|5; badgeScore: number; pastCampaigns: number; verifiedDeliveryRate: number; stakeTSG: number; wallet: string; }
interface Tranche { index: number; amountJPYC: number; milestone: L10n; status: 'released'|'review'|'flagged'|'locked'; evidenceHash?: string; aiRiskScore?: number; aiFlags?: L10n[]; validatorVotes: ('approve'|'reject'|'pending')[]; zkVerified: boolean; dueDate: string; }
interface Campaign { id: string; npoId: string; title: L10n; category: 'food'|'housing'|'elderly'; goalJPYC: number; raisedJPYC: number; donors: number; tranches: Tranche[]; disasterId: string; }
interface Tx { hash: string; from: string; to: string; amount: number; asset: 'JPYC'|'TSG'|'SBT'; kind: 'donate'|'stake'|'release'|'slash'|'mint'; time: string; }
interface Proposal { id: string; title: L10n; type: 'optimistic'|'approval'|'ratification'; forPct: number; againstPct: number; vetoPct?: number; endsInDays: number; status: 'active'|'passed'|'vetoed'; }
interface Source { id: string; label: string; url: string; }
```
- **Fictional certificates:** `RS-2027-0001` … `RS-2027-0008`.
- **Facts:** keep all real facts in `src/data/facts.ts`, each with `sourceId`. Components render `<SourceNote id=… />`.

---

## 4. Core logic (`src/lib/`, pure functions, unit tested)
```ts
// economics.ts
npoBestReply({p, S, R, T}): 'deliver'|'divert'        // deliver iff p*(S+R) >= 0.9*T
donorBestReply(npoReply): 'give'|'dontGive'
utilityValueTotal({D, s, f, V}) = D*s/(f*V)
utilityValuePerToken({D, s, Mstar, f, V}) = D*s/(Mstar*f*V)
presentValue(x, r, n) = x / (1+r)**n
platformValuePV({profit, r, n}) = (profit / r) / (1+r)**n
requiredStake({p, T, R=0}) = max(0, 0.9*T/p - R)
// merkle.ts
sha256Hex(text): Promise<string>
buildMerkleTree(leaves: string[]): Promise<string[][]>   // levels, duplicate last node if odd
getProof(levels, index): {sibling: string, isLeft: boolean}[]
verifyProof(leaf, proof, root): Promise<boolean>
```
**Tests that must pass:**
- `npoBestReply({p: 0.5, S: 45, R: 0, T: 25})` returns `'deliver'`, and the same call with `T: 100` returns `'divert'`.
- `utilityValuePerToken(1e11, 0.02, 1e8, 0.5, 10)` returns `4`.
- Professor's example: `23.5e9/0.125/1.2**10 + 14e9/0.2/1.2**10` is about `41.7e9` (±0.1e9).
- Base PV total: `utility 4e8/1.3**5 + platform 1e7/0.3/1.3**5` is about `1.167e8`.
- Merkle: every leaf's proof verifies, and a tampered leaf fails.

---

## 5. Design direction
- **Feel:** calm, trustworthy, civic. Not "crypto casino".
- **Palette:** deep navy `#16324F`, teal `#1F8A84`, warm accent `#E8A33D` (for "flagged"), off-white background. Status colours: released = teal, review = blue, flagged = amber, locked = grey.
- **Type:** system font stack with `"Hiragino Sans", "Noto Sans JP"` for Japanese. Base size 17px, generous line height.
- **Components:**
  - rounded cards, soft shadows
  - badges for Trust Badge levels (1 to 5 small shields)
  - a "Demo data" pill on every page with fictional data
  - `<SourceNote>` small grey text with an external link icon
- **Motion:** short, purposeful (the donation flow animation, validator votes appearing). Respect `prefers-reduced-motion`.
- **Accessibility:** colour is never the only signal (add an icon and text), alt text, focus rings, contrast AA.

---

## 6. Build phases with copy-paste prompts for Claude Code

### Phase 1: Scaffold and deploy (MUST, ~45 min)
> Read CLAUDE.md, docs/PROJECT_BRIEF.md and docs/MASTER_PLAN.md fully. Then set up the project:
> - Vite + React + TypeScript in the repo root.
> - Tailwind CSS v4 with the official @tailwindcss/vite plugin. Check tailwindcss.com/docs/installation first.
> - react-router with HashRouter, recharts, qrcode.react, vitest.
> - Set `base: '/tokenecon_group1/'` in vite.config.ts.
> - Add the GitHub Actions workflow for GitHub Pages, following the current official Vite guide (vite.dev/guide/static-deploy).
> - Create the folder layout from CLAUDE.md, `src/config/brand.ts`, and an I18nProvider with an EN/JA toggle that persists to localStorage.
> - Add `scripts/i18n-check.ts` and the npm scripts `test` and `i18n:check`.
> - Build a Layout with header, nav (mobile hamburger), "Demo data" pill and footer disclaimer.
> - Add placeholder pages for every route in MASTER_PLAN section 1.
>
> Make sure `npm run build`, `npm run test` and `npm run i18n:check` pass. Commit and push. Then tell me the Pages URL and what I must click in GitHub settings.

**Done when:** the live URL loads on a phone, the language toggle switches the nav text, and all routes open.

### Phase 2: Data, logic and tests (MUST, ~45 min)
> Implement `src/data/` with the typed demo data from MASTER_PLAN section 3, using the fictional scenario in PROJECT_BRIEF section 12 (3 NPOs, 3 campaigns, 4 tranches each, one flagged tranche on Hidamari tranche 3).
> - Put every real fact from PROJECT_BRIEF section 3 in `facts.ts` with sources.
> - Implement `src/lib/economics.ts`, `merkle.ts` and `hash.ts`, plus all the tests in MASTER_PLAN section 4.
> - Implement `DemoStore` (context + useReducer + localStorage) with actions: donate, runValidatorReview, postStake, claimMilestone, resetDemo.
> - Generate mock tx hashes with real SHA-256 of the tx JSON.
> - Write both EN and JA strings for all data.
>
> Run the tests, then commit.

**Done when:** all tests pass, including the professor's-example test.

### Phase 3: Home, Problem (with trust game) and Compare (MUST, ~1.5 h)
> Build `/`, `/problem` and `/compare` exactly as specified in MASTER_PLAN section 2. The trust game must use `economics.ts`, update live and include the three presets. Show sources under every real statistic. Follow the design direction in section 5. Check the pages at 375px and 1280px. Commit.

### Phase 4: How it works, Campaigns, Campaign detail and Donate (MUST, ~2 h)
> Build `/how-it-works`, `/campaigns`, `/campaigns/:id` and `/donate/:id` as specified.
> - The flagged tranche must support "Run validator review" with an animated 3-vote sequence. Afterwards it becomes Released and the NPO's badge score increases.
> - The donate flow must update the raised amount and add a tx to the log.
> - Make everything bilingual.
>
> Commit.

**Done when:** you can do the full demo loop on a phone: donate → see the escrow → clear the flag → watch the tranche release and the badge rise.

### Phase 5: Token and Governance (MUST, ~1.5 h)
> Build `/token`: the three asset cards, the allocation pie and table, the "why donors never hold TSG" callout, and the valuation calculator.
> - Show the formulas with substituted numbers.
> - Add the scenario buttons and the "Professor's example" button. It must show about ¥41.7bn.
> - Format yen with 億/万 in Japanese and bn/m in English.
>
> Build `/governance` with the four cards, the Optimism lesson, mock proposals and, if time allows, the voting-rules widget (majority / Borda / runoff on the Lecture 6 example). Commit.

### Phase 6: Roadmap and About with QR (MUST, ~40 min)
> Build `/roadmap` (timeline + risks table) and `/about`:
> - team placeholders from brand.ts
> - glossary
> - all sources
> - a large QR code for the live URL, with a full-screen mode at `/about#qr`
>
> Add the "Next →" presentation-order links on every page. Commit.

### Phase 7: Verify and NPO dashboard (SHOULD, ~1.5 h)
> Build `/verify`:
> - the Merkle/ZK demo (3 steps, real SHA-256, a tamper test that fails visibly)
> - the AI audit agent panel with simulated rule checks and a risk score
>
> Build `/npo` with the stake slider that uses `requiredStake`, the stake support fund, milestone claim and badge progress. Commit.

### Phase 8: Polish and QA (MUST, ~1 h)
> Do a full QA pass:
> - every page at 375px, 768px and 1280px; fix any overflow
> - `i18n:check` is clean, and review the Japanese for natural です・ます調
> - no em dashes in any copy
> - every real statistic has a source link
> - the "Demo data" label is on all fictional data
> - Lighthouse accessibility ≥ 90
> - "Reset demo" works
> - deep links work on the live Pages URL
> - add a favicon and Open Graph title/description
>
> Report anything you could not fix. Commit and push.

### Phase 9: AI audit agent as a Claude skill (COULD, for the final; mention it in the mid-term)
> Using `.claude/skills/relief-audit-agent/SKILL.md`, run the skill on each tranche's evidence in `src/data/`. Save the reports as `src/data/auditReports.ts` (EN and JA), and show them in the AI audit panel with the label "Generated by our Claude skill". Commit.

---

## 7. Schedule (today is Sun Dec 6)
| When | Do |
|---|---|
| Sun night | Phase 1 + Phase 2 (scaffold, deploy, data, tests) |
| Mon morning | Phase 3 + Phase 4 (the core demo) |
| Mon afternoon | Phase 5 + Phase 6 (token, governance, roadmap, QR) |
| Mon evening | Phase 7 if time allows; Phase 8 QA; groupmates proofread the Japanese on their phones |
| Mon night | Rehearse the 7-minute demo twice with a timer; print or screenshot the QR |
| Tue 9:00 | Present |

**Splitting work across 5 members:**
- 1 person drives Claude Code.
- 1 checks facts and sources.
- 1 proofreads the Japanese.
- 1 makes 3 to 4 backup slides (in case the Wi-Fi fails).
- 1 rehearses the script and times it.

---

## 8. Seven-minute demo script (presentation order)
| Time | Page | Say / do |
|---|---|---|
| 0:00 to 0:45 | Home | 義援金 is trusted but slow (15% after 3 months); 支援金 is fast but unverifiable; 74.1% are uneasy. |
| 0:45 to 1:45 | Problem | Adverse selection + moral hazard. Trust game: click "No tools" (Divert), then "Tsunagu" (Deliver). Explain `p × (S+R) ≥ 0.9T`. |
| 1:45 to 2:30 | Compare | Gitcoin, Alice, WFP: what they solve and the four gaps we fill. This answers the professor's feedback. |
| 2:30 to 4:30 | Campaign detail → Donate → Verify | Donate ¥5,000 live. Show the escrow. Show the AI-flagged duplicate invoice → run the validator review → the tranche releases, the badge rises. Show the Merkle proof, then tamper with it so it fails. |
| 4:30 to 5:45 | Token | Three assets, and why donors never hold TSG. Valuation: base ¥4/TSG in 2031, PV about ¥1.17/TSG. Click the "Professor's example" to show the method matches. |
| 5:45 to 6:30 | Governance | Scope / voting / depth / efficiency; the Optimism lesson; Emergency Council for the first 72 hours. |
| 6:30 to 7:00 | Roadmap + QR | Next steps (testnet, a pilot city, a Claude skill agent). Show the QR. |

**Backup:** if the live site fails, run `npm run dev` locally or use the screenshots.
