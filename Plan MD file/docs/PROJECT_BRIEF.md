# Project brief: Tsunagu (working name), Group 1

The source of truth for all website content. Facts in sections 3 and 5 are real and must be shown with their source. Everything in the demo (NPOs, campaigns, wallets, towns) is fictional.

## 1. Summary
After a disaster in Japan, donors face a bad choice:
- **Gienkin (義援金):** given through the Red Cross or community chests. Trusted but slow. Three months after the 2011 earthquake, only about 15% had reached victims.
- **Shienkin (支援金):** given to NPOs working on the ground. Fast, but donors cannot check how it is spent.

Donors cannot tell honest NPOs from weak or fraudulent ones before giving (adverse selection), and they cannot monitor spending afterwards (moral hazard). So frontline relief is underfunded exactly when it is needed most.

Tsunagu makes Shienkin fast **and** verifiable:
1. Donations are made in **JPYC** (a yen stablecoin, 1 JPYC = ¥1).
2. They sit in a **milestone escrow** smart contract and are released in tranches.
3. Each NPO posts a **stake** in our token, **TSG**, which is slashed if diversion is proven.
4. Every milestone is checked first by an **AI audit agent** and then by **staked validators**.
5. A **zero-knowledge proof** shows that payouts went to holders of valid disaster damage certificates (罹災証明書), without revealing who they are.
6. Each verified delivery raises the NPO's **soulbound "Trust Badge"** (an SBT that cannot be bought or sold).

Honest NPOs build reputation across disasters, and cheating becomes more costly than delivering.

## 2. What the course requires the site to show
**From the slides and transcripts:**
- **White paper sections** (Lecture 1 p.4; Lecture "Token Design" p.31):
  1. the problem
  2. token economics as a system (market design, mechanical design, token design, including distribution, supply and use cases)
  3. technology and architecture
  4. roadmap
  5. team
  6. risks and how we address them
- **Prototype:** a web app shared by QR code on presentation day (Lecture 1 p.6). This year the professor recommends AI agent skills over Replit.
- **AI agent:** each group should build an AI agent with skills that does part of the final work (Lectures 1 and 6).

**Mid-term presentation (Dec 8 and 15):**
- 7 minutes to present, then a 3 to 4 minute feedback "cold call" from another group.
- Explain the **current status** of the project.
- All members should attend.

**Professor's feedback to Group 1 (Oct 27 lecture):**
- Many donation token systems already exist (for example Gitcoin), so why is ours different?
- Task: analyse **three existing similar systems**, say **what is still unsolved**, and propose a **new mechanism**. See section 5.

**Token valuation (Dec 1 lecture):**
- Token value = utility value + platform value.
- Explain every assumption in detail.
- Use a high discount rate for a risky new DAO: he said startups can be 30% to 70%.

**DAO governance (Lecture 6, Mechanical Design):** cover scope, voting scheme, depth and efficiency, and why you can trust community members.

**Course frame:** market design (thickness, hassles, safety) + mechanical design (governance, non-financial incentives, structure) + token design (policy, financial incentives, basis).

## 3. The problem: real facts (show with sources)
| Fact | Source |
|---|---|
| Tohoku 2011: by June 3, 2011, about ¥251.4bn of Gienkin had been collected, but only about ¥37bn (about 15%) had reached victims. Bottlenecks: damage checks and municipal staff. | J-CAST, Jun 10 2011: https://www.j-cast.com/2011/06/10097934.html?p=all |
| Donations for the 2011 earthquake totalled about ¥600bn (600 billion yen), from 85.12 million donors. | Donation White Paper 2012 summary: https://jfra.jp/documents/GJ2012_summary.pdf |
| Noto 2024: Ishikawa's three Gienkin accounts (prefecture, Red Cross branch, community chest) held about ¥78.3bn (78.3 billion yen) as of Jan 20, 2025. | Ishikawa Prefecture: https://www.pref.ishikawa.lg.jp/kisya/r6-1/documents/0121_15_kenfukukikakuchousei1.pdf |
| 74.1% of people in Japan feel uneasy about whether donated money is used properly. | Donation White Paper 2025, figure as corrected by JFRA: https://jfra.jp/pdf/gj2025_correction.pdf |
| Reasons people don't donate (2013 survey): not enough information 42.0%, distrust 35.2%. | Cabinet Secretariat reference: https://www.cas.go.jp/jp/seisaku/kyojo/dai1/sankou.pdf |
| After the Noto quake, scam calls pretended to collect Gienkin. | Business Insider Japan, Jan 19 2024: https://www.businessinsider.jp/article/281291/ |
| ¥2,646,020 of 24-Hour TV donations were embezzled at Nihonkai TV (announced Nov 28, 2023). | Tokyo Sports: https://www.tokyo-sports.co.jp/articles/-/284236 |
| #web3prayforjapan crypto donations were converted to yen and passed to the Red Feather Community Chest, so the on-chain trail ended at conversion. | CoinPost: https://coinpost.jp/?p=502277 |
| Individual donations in Japan in 2024: ¥2.0261 trillion, of which Furusato Nozei was ¥1.2728 trillion (¥753.3bn excluding it). | Donation White Paper 2025 release: https://webtan.impress.co.jp/r/prtimes/items/000000049.000059179 |
| Japan gives 0.16% of income, the lowest in the G7. | CAF World Giving Report 2025: https://kyodonewsprwire.jp/release/202507212441 |

## 4. Market failure and game model
- **Failure:** information asymmetry before giving (adverse selection: honest NPOs vs scams) and after giving (moral hazard, a principal-agent problem). Hansmann (1980) calls this "contract failure" (https://yalelawjournal.org/article/the-role-of-nonprofit-enterprise).
- **Trust game, payoffs (donor, NPO):**
  - don't give: (0, 0)
  - give ¥100 and the NPO delivers: (+20, +10)
  - give ¥100 and the NPO diverts: (-100, +100)
- **Without tools:** backward induction says the NPO diverts, so the donor doesn't give. Under-giving is the equilibrium, and 30 of surplus is lost.
- **Fix as a commitment device:** the NPO delivers iff `p × (S + R) ≥ 0.9 × T`.
  - `p` = detection probability, `S` = stake, `R` = reputation value at risk, `T` = tranche size.
  - With no escrow (T = 100) and p = 0.5, the NPO needs S ≥ 180.
  - With 4 tranches (T = 25), it needs only S ≥ 45.
  - So tranches plus stakes make honesty the best reply at a stake small NPOs can afford.

## 5. Existing solutions and what is still unsolved (professor's task)
| System | What it does | Gap for Japanese disaster relief |
|---|---|---|
| **Gitcoin** (public goods, quadratic funding; $60M+ to 3,715 projects per gitcoin.co/about) | Fixes free-riding in public-goods funding: decides how to split a matching pool. | Does not monitor whether a funded team actually delivers. QF needs Sybil resistance. No disaster eligibility checks. |
| **Alice** (2017 pilot with St Mungo's, UK) | Donations on Ethereum held until the charity's project goal is confirmed. | Closest to us, but a small pilot. Outcome checks rely on appointed validators with no stake. No privacy layer for beneficiaries. Not in Japan. |
| **WFP Building Blocks** (refugee aid, Jordan) | Permissioned blockchain for one agency's aid payments. Cuts bank fees. | Run by a single agency, built for efficiency rather than donor trust. Donors cannot verify it. |
| **Japanese channels** (Red Cross Gienkin, community chest NPO funds such as Borasapo, Furusato Nozei disaster donations) | Trusted but slow (Gienkin), or fast but hard to verify (NPO Shienkin). Furusato Nozei funds municipal budgets. | No channel is both fast and verifiable. |

**Still unsolved (our four answers):**
1. **Fast and verifiable at the same time.** Tranches let money move in days while each release is checked.
2. **A cost to cheating, not just visibility.** Staked NPOs and staked validators have money on the line. Transparency alone is not accountability.
3. **Last-mile proof without exposing victims.** A ZK membership proof is checked against the city's disaster damage certificate list. Only a Merkle root goes on chain.
4. **Reputation that carries across disasters.** Non-transferable SBT Trust Badges turn a one-shot game into a repeated game, which fixes adverse selection for the next disaster.

## 6. Mechanism: how a donation moves
1. **NPO onboarding:** the NPO registers, passes a KYC check, posts a TSG stake and publishes its plan. The plan's hash is stored on chain.
2. **Donation:** the donor pays in yen through an on-ramp, or in JPYC. The funds go into the campaign escrow. The donor gets a non-transferable donation receipt (POAP-style) and a tracking page.
3. **Milestone claim:** the NPO claims milestone k and uploads evidence (receipts, photos). Only hashes go on chain.
4. **AI audit agent (first pass):**
   - checks receipt totals against the claim
   - flags duplicate invoices
   - flags unusual wallet flows (for example, funds sent back to insiders)
   - outputs a risk score and a short report
5. **Validators:** 3 randomly chosen staked validators review the claim. A random cross-check calls a sample of beneficiaries. A 2-of-3 approval is needed. A wrong approval slashes the validator.
6. **ZK eligibility proof:** the NPO proves that its cash payouts went to holders of valid disaster damage certificates. The city publishes the Merkle root of its certificate list, and the verifier contract learns only "yes".
7. **Release:** the tranche is released. If the NPO misses a deadline or diversion is proven, the escrow freezes, the stake is slashed and the remaining funds are refunded or redirected by DAO vote.
8. **Reputation:** each verified tranche raises the NPO's Trust Badge score (`mintReputationBadge(address npo, uint256 score)`).

**Contract interfaces (target design, for the white paper and the "Architecture" page):**
- `openCampaign(bytes32 planHash, uint256 trancheSize, uint8 tranches, uint64 milestoneWindow)`
- `postStake(uint256 amount)`
- `donate(uint256 campaignId, uint256 amount)`
- `claimMilestone(uint256 campaignId, bytes32 evidenceHash)`
- `withdrawTranche(uint256 campaignId)`
- `slashMissedDeadline(uint256 campaignId)`
- `refund(uint256 campaignId)`
- `verifySpendingProof(bytes zkProof, bytes32 rootHash) returns (bool)`
- `mintReputationBadge(address npo, uint256 score)` (ERC-5192 soulbound: `locked()` returns true, transfers revert)

**Target chain:** Polygon PoS, where JPYC is issued. This keeps fees low compared with Ethereum L1.

## 7. Token design
**Three assets:**
| Asset | Type | Role |
|---|---|---|
| JPYC | Yen stablecoin (external, 1:1) | What donors give. Keeps donations' yen value stable. |
| **TSG** (Tsunagu token) | Fungible utility + governance token (ERC-20) | Stakes for NPOs and validators, validator rewards, verification fees, governance votes. |
| Trust Badge | Soulbound token (ERC-5192) | NPO reputation, levels 1 to 5. Cannot be bought or sold. |

**TSG supply:** M* = 100,000,000 (fixed cap, no inflation).

| Allocation | % | Notes |
|---|---|---|
| Disaster reserve | 30 | Deployed by DAO vote after a disaster. Also a price stabiliser: sells into spikes, buys dips. |
| Validator rewards | 20 | Released over 5 years. |
| NPO stake support | 15 | Lent (locked) to small NPOs so they can afford stakes. |
| Community and ecosystem | 15 | Grants and rewards for active delegates. |
| Team | 15 | 4-year vesting, 1-year cliff. |
| Liquidity | 5 | DEX pool. |

**Float factor:** f ≈ 0.5 in the steady state. The other half is in the reserve, staked, or not yet vested.

**Demand drivers:**
- NPOs must stake TSG in proportion to tranche size (from the game: S ≥ 0.9T / p).
- Validators must stake to be selected.
- Verification fees are paid in TSG.
- Locking for governance.

**Why donors don't hold TSG:** donors give JPYC, so token price swings never touch donations. The professor's "velocity problem" and the volatility risk stay away from victims.

## 8. Token valuation (Dec 1 lecture method)
**Utility value:** `p = (D × s) / (M* × f × V)`

| Input | Base value | Reasoning |
|---|---|---|
| D | ¥100bn per year (1,000 billion yen) | Disaster donations in a big-disaster year. Noto 2024: Ishikawa's Gienkin alone was ¥78.3bn; plus about ¥6.4bn from large companies in the first two months (Keidanren, via Donation White Paper Plus 2024: https://jfra.jp/wp/wp-content/uploads/2024/06/fb598bc8ceecc769cba068d94c49e144.pdf); plus over ¥1.7bn on Satofuru's disaster site (https://netshop.impress.co.jp/r/prtimes/items/000001229.000025119). |
| s | 2% | About the size of the largest single channels after the Red Cross: さとふる ≈ 1.7%; docomo's Noto fundraiser ¥712.7m ≈ 0.7% (https://www.docomo.ne.jp/corporate/csr/social/charity/report/noto_202401/). |
| M* | 100,000,000 TSG | Design choice. |
| f | 0.5 | Reserve, stakes and vesting lock half. |
| V | 10 per year | Assumption: an average holding period of about 5 weeks. |

**Results:**
- Y = D × s = ¥2.0bn (2.0 billion yen) of donations secured per year.
- Utility value in the target year (2031) = Y / (f × V) = ¥400m, i.e. **¥4 per TSG**.
- Present value at r = 30% over 5 years: ¥400m / 1.3^5 ≈ **¥108m**.

**Platform (governance) value, income approach:**
- Fee: 1% of donations released = ¥20m revenue per year.
- Assume a 50% margin, so ¥10m profit per year from 2031.
- PV = ¥10m / 0.3 / 1.3^5 ≈ **¥9.0m**.

**Total token value (PV)** ≈ ¥108m + ¥9m ≈ **¥117m, about ¥1.17 per TSG.**

**Scenarios** (target-year utility value per token, undiscounted):
- Low (s 1%, V 20): ¥1
- Base: ¥4
- High (s 5%, V 5): ¥20
- A quiet year with no big disaster (D at one tenth): ¥0.4

**Check:** the professor's EY-style example must reproduce: 23.5bn / 0.125 / 1.2^10 ≈ ¥30.4bn utility, 14bn / 0.2 / 1.2^10 ≈ ¥11.3bn platform, total ≈ ¥41.7bn. Make this a unit test.

**Takeaways for the presentation:**
1. Value is pro-cyclical with disasters.
2. The platform value is small on purpose. A charity platform should keep fees low, so most of TSG's value comes from its staking utility.
3. Lowering V or f raises p. Stakes do both.

## 9. Governance (scope, voting scheme, depth, efficiency)
**Scope.** The DAO votes on:
- approving and removing validators
- slashing appeals
- the fee rate and the stake ratio
- deploying the disaster reserve
- which disasters are eligible (events where the Disaster Relief Act applies)

It does **not** vote on which individual victims get aid. Municipalities and NPOs decide that, and personal data never goes on chain.

**Voting scheme:**
- Parameter and treasury votes: TSG stake-weighted, with delegation.
- Routine changes use **optimistic approval**: a change passes unless 20% of delegated TSG vetoes it within 7 days.
- Validator elections use **approval voting**, which avoids vote-splitting (Lecture 6: majority vs Borda vs runoff).
- An **Emergency Council** (5 of 7 multisig, elected) can release reserve funds in the first 72 hours after a disaster. The full DAO must ratify within 30 days or the Council is removed.
- NPOs and validators hold Trust Badges. A badge-holder vote (one badge, one vote) can veto changes to slashing rules, so token whales cannot rewrite the rules that punish them.

**Depth.** Token holders are not asked to judge receipts. The AI audit agent and staked expert validators (accountants, Social Welfare Council staff, local volunteers) do that.

**Efficiency.** Delegation, optimistic approval and the Emergency Council keep turnout needs low.

**Lesson from Optimism** (Ryuichiro's DAO assignment): Optimism paused its one-member-one-vote Citizens' House in June 2026 because participation was low. So we do not rely on mass participation; we pay and rotate a small set of accountable validators.

**Why we can trust members:**
- Stakes: skin in the game.
- Random selection and rotation.
- Public voting records.
- SBT reputation that cannot be bought.

## 10. Roadmap (hypothetical)
| When | Milestone |
|---|---|
| Dec 2026 | Mock website + draft white paper (mid-term) |
| Jan 2027 | Final presentation: prototype, white paper, AI audit agent (AI skill) |
| 2027 H1 | Testnet escrow + Trust Badge contracts (Polygon Amoy testnet); pilot design with 1 or 2 partner NPOs |
| 2027 H2 | ZK eligibility circuit; work with one municipality to publish a disaster damage certificate Merkle root |
| 2028 | Mainnet for the next major disaster; handover to the DAO |

## 11. Risks and responses
| Risk | Response |
|---|---|
| Oracle / last mile: the chain sees flows, not real delivery | AI pre-check + staked validators + random beneficiary calls + ZK eligibility. Claim "cuts monitoring costs and makes diversion detectable", not "zero asymmetry". |
| Privacy (data on a public chain cannot be deleted) | Only hashes and Merkle roots go on chain. Personal data stays with the city and the NPO. |
| Elderly donors and UX | Yen on-ramp, large text, Japanese UI, no wallet needed to donate. |
| JPYC limits and regulation | Payment Services Act rules for stablecoin issuers; JPYC issuance and redemption were capped at ¥1m per day at launch (Impress Watch: https://www.watch.impress.co.jp/docs/news/2058390.html); TSG may count as a crypto asset under Japanese law and needs legal review. |
| Token volatility / velocity | Donations stay in JPYC; stakes lower f and V; the reserve stabilises the price. |
| Validator collusion / Sybil | Stakes, random selection, rotation, KYC for validators, slashing. |
| Overhead myth (NPOs starved of admin money) | Allow a capped admin share per tranche and make it transparent. |
| Municipalities may not cooperate | Start with one pilot city. Fall back to NPO-signed beneficiary lists with random checks. |

## 12. Fictional demo scenario for the site
A fictional M7.1 earthquake hits the fictional "Minami-Sora region" on 2027-02-14. Three fictional NPOs run campaigns:
1. **Hidamari Relief Kitchen:** hot meals at shelters. Trust Badge level 4, 3 past campaigns.
2. **Sora Home Repair Team:** cleanup and temporary repairs. Level 2, 1 past campaign.
3. **New NPO "Kizuna Care Link":** check-ins on elderly people in temporary housing. Level 1, new. Shows the cold-start problem and the stake support fund.

Each campaign has 4 tranches with different statuses: released / under review / AI-flagged / locked. One tranche is AI-flagged for a duplicate invoice, then cleared by validators after the NPO uploads the corrected receipt. This is the demo highlight.

## 13. Glossary (show on the site)
- **Gienkin:** donations distributed equally to victims through public committees.
- **Shienkin:** donations to groups doing relief work.
- **Disaster damage certificate (罹災証明書):** a municipal certificate of disaster damage.
- **JPYC:** a yen stablecoin.
- **SBT:** soulbound (non-transferable) token.
- **ZK proof:** proves a statement is true without revealing the data behind it.
- **Merkle root:** one hash that summarises a list.
- **Escrow:** money held by a contract until conditions are met.
- **Stake:** collateral that can be slashed.
- **Velocity:** how often a token changes hands per year.
- **Float:** the share of tokens actually circulating.
