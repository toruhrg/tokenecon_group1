import type { L10n } from '../i18n/types.ts'

// Long-form bilingual content taken from docs/PROJECT_BRIEF.md.

export type Mark = 'yes' | 'partial' | 'no'
export interface CompareRow { id: string; name: L10n; what: L10n; sourceId?: string; marks: { mark: Mark; note: L10n }[] }

// Columns: fast, verifiable delivery, cost to cheating, victim privacy, reputation across disasters, Japan disaster fit.
export const compareRows: CompareRow[] = [
  {
    id: 'gitcoin', sourceId: 'gitcoin',
    name: { en: 'Gitcoin', ja: 'Gitcoin' },
    what: { en: 'Public goods funding with quadratic funding. $60M+ to 3,715 projects.', ja: 'クアドラティック・ファンディングによる公共財への資金提供。3,715のプロジェクトに6,000万ドル以上。' },
    marks: [
      { mark: 'partial', note: { en: 'It decides how to split a matching pool. It is not built for emergency payouts.', ja: 'マッチング資金の配分を決める仕組みで、緊急の支払い向けではありません。' } },
      { mark: 'no', note: { en: 'It does not monitor whether a funded team actually delivers.', ja: '資金を受けたチームが実際に成果を届けたかは確認しません。' } },
      { mark: 'no', note: { en: 'Funded teams post no stake that can be slashed.', ja: '資金を受けたチームは、没収されうるステークを預けません。' } },
      { mark: 'no', note: { en: 'No disaster eligibility checks, so no privacy layer for victims.', ja: '被災者の資格確認がなく、被災者のためのプライバシー層もありません。' } },
      { mark: 'no', note: { en: 'No delivery record that carries from one disaster to the next.', ja: '災害をまたいで引き継がれる実績の記録がありません。' } },
      { mark: 'no', note: { en: 'Quadratic funding needs Sybil resistance and it has no link to Japanese disaster certificates.', ja: 'クアドラティック・ファンディングにはシビル耐性が必要で、日本の罹災証明書とも連携していません。' } },
    ],
  },
  {
    id: 'alice',
    name: { en: 'Alice', ja: 'Alice' },
    what: { en: "2017 pilot with St Mungo's (UK). Donations on Ethereum are held until the charity's goal is confirmed.", ja: '2017年に英国のSt Mungo\'sと行った実証実験。慈善団体の目標達成が確認されるまで、寄付をイーサリアム上で保留します。' },
    marks: [
      { mark: 'partial', note: { en: 'Money is held until a project goal is confirmed, in a small pilot.', ja: '小規模な実証実験で、目標の達成が確認されるまでお金は保留されます。' } },
      { mark: 'partial', note: { en: 'The closest to us, but outcome checks rely on appointed validators.', ja: '私たちに最も近い仕組みですが、成果の確認は指名されたバリデーターに頼っています。' } },
      { mark: 'no', note: { en: 'Validators have no stake, so a wrong approval costs them nothing.', ja: 'バリデーターにステークがないため、誤った承認をしても損をしません。' } },
      { mark: 'no', note: { en: 'No privacy layer for beneficiaries.', ja: '受益者のためのプライバシー層がありません。' } },
      { mark: 'no', note: { en: 'No reputation that carries across campaigns.', ja: 'キャンペーンをまたいで引き継がれる評判がありません。' } },
      { mark: 'no', note: { en: 'Not in Japan.', ja: '日本では提供されていません。' } },
    ],
  },
  {
    id: 'wfp',
    name: { en: 'WFP Building Blocks', ja: 'WFP Building Blocks' },
    what: { en: "Refugee aid in Jordan. A permissioned blockchain for one agency's aid payments. It cuts bank fees.", ja: 'ヨルダンでの難民支援。一つの機関の支援金支払いに使う許可型ブロックチェーンで、銀行手数料を削減します。' },
    marks: [
      { mark: 'yes', note: { en: 'Built for efficient aid payments.', ja: '支援金を効率よく支払うために作られています。' } },
      { mark: 'no', note: { en: 'Run by a single agency. Donors cannot verify it.', ja: '一つの機関が運営しており、寄付者は検証できません。' } },
      { mark: 'no', note: { en: 'Built for efficiency, not for donor trust. No stakes.', ja: '寄付者の信頼ではなく効率のための仕組みで、ステークはありません。' } },
      { mark: 'partial', note: { en: 'The chain is permissioned, so the data stays with one agency.', ja: '許可型チェーンのため、データは一つの機関の中にとどまります。' } },
      { mark: 'no', note: { en: 'No shared reputation for outside NPOs.', ja: '外部のNPOが共有できる評判の仕組みがありません。' } },
      { mark: 'no', note: { en: 'Built for refugee aid by one agency, not for Japanese NPO relief.', ja: '一つの機関による難民支援向けで、日本のNPOによる災害支援向けではありません。' } },
    ],
  },
  {
    id: 'japan',
    name: { en: 'Japanese channels', ja: '日本の既存の寄付先' },
    what: { en: 'Red Cross Gienkin, community chest NPO funds such as Borasapo, and Furusato Nozei disaster donations.', ja: '日本赤十字社の義援金、「ボラサポ」などの共同募金会のNPO向け助成、ふるさと納税の災害支援寄付。' },
    marks: [
      { mark: 'partial', note: { en: 'Gienkin is slow. NPO Shienkin is fast.', ja: '義援金は届くのが遅く、NPOへの支援金は速く届きます。' } },
      { mark: 'partial', note: { en: 'Gienkin is trusted. NPO Shienkin is hard to verify.', ja: '義援金は信頼されていますが、NPOへの支援金は使い道を確認しにくいです。' } },
      { mark: 'no', note: { en: 'No stake is lost if money is diverted.', ja: 'お金が流用されても、没収されるステークがありません。' } },
      { mark: 'yes', note: { en: 'Personal data stays with municipalities and is not published.', ja: '個人情報は自治体が管理し、公開されません。' } },
      { mark: 'partial', note: { en: 'Trust rests on well-known names. There is no shared record of verified delivery.', ja: '信頼は知名度に頼っており、検証済みの実績を共有する記録はありません。' } },
      { mark: 'yes', note: { en: 'Made for Japanese disasters, but no channel is both fast and verifiable.', ja: '日本の災害向けですが、速さと検証のしやすさを両立する寄付先はありません。' } },
    ],
  },
  {
    id: 'tsunagu',
    name: { en: 'Tsunagu (our design)', ja: 'つなぐ(私たちの設計)' },
    what: { en: 'Milestone escrow in JPYC, staked NPOs and validators, ZK eligibility proof and soulbound Trust Badges.', ja: 'JPYCのマイルストーン・エスクロー、ステークを預けるNPOとバリデーター、ZKによる資格証明、譲渡できないトラストバッジ。' },
    marks: [
      { mark: 'yes', note: { en: 'Tranches let money move in days while each release is checked.', ja: 'トランシェに分けることで、毎回の放出を確認しながら数日でお金を動かせます。' } },
      { mark: 'yes', note: { en: 'An AI audit agent and staked validators check every milestone.', ja: 'AI監査エージェントとステークを預けたバリデーターが、すべてのマイルストーンを確認します。' } },
      { mark: 'yes', note: { en: 'NPO and validator stakes are slashed if diversion is proven.', ja: '流用が証明されると、NPOとバリデーターのステークが没収されます。' } },
      { mark: 'yes', note: { en: 'A ZK membership proof. Only a Merkle root goes on chain.', ja: 'ZKのメンバーシップ証明を使い、オンチェーンに載るのはマークルルートだけです。' } },
      { mark: 'yes', note: { en: 'Non-transferable Trust Badges turn a one-shot game into a repeated game.', ja: '譲渡できないトラストバッジが、1回きりのゲームを繰り返しゲームに変えます。' } },
      { mark: 'yes', note: { en: 'Designed around Shienkin, JPYC and disaster damage certificates. This is a target design, not a live system.', ja: '支援金、JPYC、罹災証明書を前提に設計しています。これは目標とする設計で、稼働中のシステムではありません。' } },
    ],
  },
]

export const unsolved: { title: L10n; text: L10n }[] = [
  { title: { en: 'Fast and verifiable at the same time', ja: '速さと検証を同時に実現' },
    text: { en: 'Tranches let money move in days while each release is checked.', ja: 'トランシェに分けることで、毎回の放出を確認しながら数日でお金を動かせます。' } },
  { title: { en: 'A cost to cheating, not just visibility', ja: '見えるだけでなく、不正にコストを' },
    text: { en: 'Staked NPOs and staked validators have money on the line. Transparency alone is not accountability.', ja: 'ステークを預けたNPOとバリデーターは、自分のお金をかけています。透明性だけでは説明責任になりません。' } },
  { title: { en: 'Last-mile proof without exposing victims', ja: '被災者を明かさないラストマイルの証明' },
    text: { en: "A ZK membership proof is checked against the city's disaster damage certificate list. Only a Merkle root goes on chain.", ja: 'ZKのメンバーシップ証明を、市の罹災証明書リストと照合します。オンチェーンに載るのはマークルルートだけです。' } },
  { title: { en: 'Reputation that carries across disasters', ja: '災害をまたいで引き継がれる評判' },
    text: { en: 'Non-transferable SBT Trust Badges turn a one-shot game into a repeated game. This fixes adverse selection for the next disaster.', ja: '譲渡できないSBTのトラストバッジが、1回きりのゲームを繰り返しゲームに変えます。次の災害での逆選択を解決します。' } },
]

export type Actor = 'donor' | 'npo' | 'ai' | 'validator' | 'city' | 'contract'
export interface FlowStep { icon: string; title: L10n; text: L10n; actors: Actor[]; fn: string }

export const flowSteps: FlowStep[] = [
  { icon: 'building', actors: ['npo', 'contract'], fn: 'postStake(amount) · openCampaign(planHash, trancheSize, tranches, milestoneWindow)',
    title: { en: 'NPO onboarding', ja: 'NPOの登録' },
    text: { en: 'The NPO registers, passes a KYC check, posts a TSG stake and publishes its plan. The hash of the plan is stored on chain.', ja: 'NPOが登録し、本人確認(KYC)を通過し、TSGをステークして計画を公開します。計画のハッシュがオンチェーンに保存されます。' } },
  { icon: 'heart', actors: ['donor', 'contract'], fn: 'donate(campaignId, amount)',
    title: { en: 'Donation', ja: '寄付' },
    text: { en: 'The donor pays in yen through an on-ramp, or in JPYC. The funds go into the campaign escrow. The donor gets a non-transferable receipt and a tracking page.', ja: '寄付者は円(オンランプ経由)またはJPYCで支払います。資金はキャンペーンのエスクローに入り、寄付者は譲渡できない受領証と追跡ページを受け取ります。' } },
  { icon: 'doc', actors: ['npo'], fn: 'claimMilestone(campaignId, evidenceHash)',
    title: { en: 'Milestone claim', ja: 'マイルストーンの申請' },
    text: { en: 'The NPO claims a milestone and uploads evidence such as receipts and photos. Only hashes go on chain.', ja: 'NPOがマイルストーンの達成を申請し、領収書や写真などの証拠を提出します。オンチェーンに載るのはハッシュだけです。' } },
  { icon: 'cpu', actors: ['ai'], fn: 'off-chain: relief-audit-agent',
    title: { en: 'AI audit agent (first pass)', ja: 'AI監査エージェント(一次チェック)' },
    text: { en: 'It checks receipt totals against the claim, flags duplicate invoices and unusual wallet flows, and writes a risk score with a short report.', ja: '領収書の合計を申請額と照合し、請求書の重複や不自然なウォレットの動きを検出して、リスクスコアと短い報告書を作ります。' } },
  { icon: 'users', actors: ['validator'], fn: 'off-chain review · 2-of-3 approval',
    title: { en: 'Validators', ja: 'バリデーター' },
    text: { en: 'Three randomly chosen staked validators review the claim. A random cross-check calls a sample of beneficiaries. Two of three must approve. A wrong approval slashes the validator.', ja: '無作為に選ばれた3人のステーク済みバリデーターが申請を審査し、受益者の一部に電話で確認します。3人中2人の承認が必要で、誤った承認をしたバリデーターはステークを没収されます。' } },
  { icon: 'key', actors: ['npo', 'city', 'contract'], fn: 'verifySpendingProof(zkProof, rootHash) returns (bool)',
    title: { en: 'ZK eligibility proof', ja: 'ZKによる資格証明' },
    text: { en: 'The NPO proves that cash payouts went to holders of valid disaster damage certificates. The city publishes the Merkle root of its list, and the contract learns only "yes".', ja: 'NPOは、現金給付が有効な罹災証明書を持つ人に届いたことを証明します。市は証明書リストのマークルルートを公開し、コントラクトが知るのは「はい」という結果だけです。' } },
  { icon: 'unlock', actors: ['contract'], fn: 'withdrawTranche(campaignId) · slashMissedDeadline(campaignId) · refund(campaignId)',
    title: { en: 'Release', ja: '資金の放出' },
    text: { en: 'The tranche is released. If the NPO misses a deadline or diversion is proven, the escrow freezes, the stake is slashed and the remaining funds are refunded or redirected by DAO vote.', ja: 'トランシェが放出されます。期限を守れなかった場合や流用が証明された場合は、エスクローが凍結され、ステークが没収され、残りの資金はDAOの投票で返金または別の用途に回されます。' } },
  { icon: 'shield', actors: ['contract', 'npo'], fn: 'mintReputationBadge(npo, score)',
    title: { en: 'Reputation', ja: '評判' },
    text: { en: "Each verified tranche raises the NPO's Trust Badge score. The badge is soulbound, so it cannot be bought or sold.", ja: '検証済みのトランシェごとに、NPOのトラストバッジのスコアが上がります。バッジはソウルバウンドなので、売買できません。' } },
]

export const architecture: { layer: L10n; detail: L10n }[] = [
  { layer: { en: 'Chain (L2)', ja: 'チェーン(L2)' }, detail: { en: 'Polygon PoS, where JPYC is issued. Fees stay low compared with Ethereum L1.', ja: 'JPYCが発行されているPolygon PoS。イーサリアムL1より手数料を低く抑えられます。' } },
  { layer: { en: 'Smart contracts', ja: 'スマートコントラクト' }, detail: { en: 'Escrow, Trust Badge and ZK verifier.', ja: 'エスクロー、トラストバッジ、ZK検証コントラクト。' } },
  { layer: { en: 'Wallet', ja: 'ウォレット' }, detail: { en: 'Embedded wallet and a yen on-ramp, so donors need no wallet of their own.', ja: '組み込みウォレットと円のオンランプ。寄付者は自分のウォレットを用意する必要がありません。' } },
  { layer: { en: 'Oracle', ja: 'オラクル' }, detail: { en: 'Staked validators and the AI audit agent.', ja: 'ステーク済みのバリデーターとAI監査エージェント。' } },
  { layer: { en: 'Storage', ja: 'ストレージ' }, detail: { en: 'Evidence on IPFS, hashes on chain.', ja: '証拠はIPFSに、ハッシュはオンチェーンに保存します。' } },
  { layer: { en: 'Identity', ja: 'アイデンティティ' }, detail: { en: 'Soulbound tokens (ERC-5192) for NPO reputation.', ja: 'NPOの評判を表すソウルバウンドトークン(ERC-5192)。' } },
]

export const contractInterfaces = `openCampaign(bytes32 planHash, uint256 trancheSize, uint8 tranches, uint64 milestoneWindow)
postStake(uint256 amount)
donate(uint256 campaignId, uint256 amount)
claimMilestone(uint256 campaignId, bytes32 evidenceHash)
withdrawTranche(uint256 campaignId)
slashMissedDeadline(uint256 campaignId)
refund(uint256 campaignId)
verifySpendingProof(bytes zkProof, bytes32 rootHash) returns (bool)
mintReputationBadge(address npo, uint256 score)
// ERC-5192 soulbound: locked() returns true, transfers revert`

export const allocations: { name: L10n; pct: number; note: L10n; colour: string }[] = [
  { pct: 30, colour: '#16324F', name: { en: 'Disaster reserve', ja: '災害準備金' }, note: { en: 'Deployed by DAO vote after a disaster. Also a price stabiliser: it sells into spikes and buys dips.', ja: '災害のあとにDAOの投票で使います。価格の安定にも使い、急騰時に売り、下落時に買います。' } },
  { pct: 20, colour: '#1F8A84', name: { en: 'Validator rewards', ja: 'バリデーター報酬' }, note: { en: 'Released over 5 years.', ja: '5年かけて放出します。' } },
  { pct: 15, colour: '#E8A33D', name: { en: 'NPO stake support', ja: 'NPOステーク支援' }, note: { en: 'Lent (locked) to small NPOs so they can afford stakes.', ja: '小さなNPOがステークを用意できるように、ロックした状態で貸し出します。' } },
  { pct: 15, colour: '#5B7FA6', name: { en: 'Community and ecosystem', ja: 'コミュニティとエコシステム' }, note: { en: 'Grants and rewards for active delegates.', ja: '助成金と、活動的な代理人への報酬です。' } },
  { pct: 15, colour: '#8A6BAE', name: { en: 'Team', ja: 'チーム' }, note: { en: '4-year vesting, 1-year cliff.', ja: '4年間のベスティング、1年間のクリフ。' } },
  { pct: 5, colour: '#9AA7B4', name: { en: 'Liquidity', ja: '流動性' }, note: { en: 'DEX pool.', ja: 'DEXの流動性プール。' } },
]

export const governanceCards: { title: L10n; points: L10n[] }[] = [
  { title: { en: 'Scope', ja: '対象範囲' }, points: [
    { en: 'The DAO votes on validators, slashing appeals, the fee rate, the stake ratio, the disaster reserve and which disasters are eligible (events where the Disaster Relief Act applies).', ja: 'DAOは、バリデーターの承認と解任、没収への異議、手数料率、ステーク比率、災害準備金の使用、対象となる災害(災害救助法が適用された災害)について投票します。' },
    { en: 'It does not vote on which individual victims get aid. Municipalities and NPOs decide that, and personal data never goes on chain.', ja: '個々の被災者への支援については投票しません。それは自治体とNPOが決め、個人情報はオンチェーンに載りません。' },
  ] },
  { title: { en: 'Voting scheme', ja: '投票方式' }, points: [
    { en: 'Parameter and treasury votes are TSG stake-weighted, with delegation.', ja: 'パラメーターと財務の投票は、TSGのステーク量に応じた重みで行い、委任もできます。' },
    { en: 'Routine changes use optimistic approval: a change passes unless 20% of delegated TSG vetoes it within 7 days.', ja: '日常的な変更はオプティミスティック承認です。7日以内に委任されたTSGの20%が拒否しないかぎり可決されます。' },
    { en: 'Validator elections use approval voting, which avoids vote-splitting.', ja: 'バリデーターの選挙には承認投票を使い、票割れを防ぎます。' },
    { en: 'An elected Emergency Council (5 of 7 multisig) can release reserve funds in the first 72 hours. The full DAO must ratify within 30 days or the Council is removed.', ja: '選挙で選ばれた緊急評議会(7人中5人のマルチシグ)は、災害後72時間以内に準備金を放出できます。DAOが30日以内に追認しない場合、評議会は解任されます。' },
    { en: 'Badge holders (one badge, one vote) can veto changes to slashing rules, so token whales cannot rewrite the rules that punish them.', ja: 'バッジ保有者(1バッジ1票)は没収ルールの変更を拒否できます。大口のトークン保有者が、自分を罰するルールを書き換えることはできません。' },
  ] },
  { title: { en: 'Depth', ja: '深さ' }, points: [
    { en: 'Token holders are not asked to judge receipts. The AI audit agent and staked expert validators (accountants, Social Welfare Council staff, local volunteers) do that.', ja: 'トークン保有者に領収書の判断は求めません。それはAI監査エージェントと、ステークを預けた専門家のバリデーター(会計士、社会福祉協議会の職員、地元のボランティア)が行います。' },
  ] },
  { title: { en: 'Efficiency', ja: '効率' }, points: [
    { en: 'Delegation, optimistic approval and the Emergency Council keep turnout needs low.', ja: '委任、オプティミスティック承認、緊急評議会によって、高い投票率がなくても運営できます。' },
  ] },
]

export const trustReasons: L10n[] = [
  { en: 'Stakes: skin in the game.', ja: 'ステーク:自分のお金をかけています。' },
  { en: 'Random selection and rotation.', ja: '無作為の選出と交代制。' },
  { en: 'Public voting records.', ja: '公開される投票記録。' },
  { en: 'SBT reputation that cannot be bought.', ja: '買うことのできないSBTの評判。' },
]

export const roadmap: { when: L10n; what: L10n; now?: boolean }[] = [
  { now: true, when: { en: 'Dec 2026', ja: '2026年12月' }, what: { en: 'Mock website and draft white paper (mid-term)', ja: 'モックサイトとホワイトペーパーの草案(中間発表)' } },
  { when: { en: 'Jan 2027', ja: '2027年1月' }, what: { en: 'Final presentation: prototype, white paper and the AI audit agent (AI skill)', ja: '最終発表:プロトタイプ、ホワイトペーパー、AI監査エージェント(AIスキル)' } },
  { when: { en: '2027 H1', ja: '2027年上半期' }, what: { en: 'Testnet escrow and Trust Badge contracts (Polygon Amoy testnet). Pilot design with 1 or 2 partner NPOs.', ja: 'テストネットでのエスクローとトラストバッジのコントラクト(Polygon Amoy)。1〜2団体の提携NPOと実証実験を設計。' } },
  { when: { en: '2027 H2', ja: '2027年下半期' }, what: { en: 'ZK eligibility circuit. Work with one municipality to publish a disaster damage certificate Merkle root.', ja: 'ZK資格証明の回路。一つの自治体と協力し、罹災証明書のマークルルートを公開。' } },
  { when: { en: '2028', ja: '2028年' }, what: { en: 'Mainnet for the next major disaster. Handover to the DAO.', ja: '次の大規模災害に向けてメインネットで稼働。運営をDAOに移管。' } },
]

export const risks: { risk: L10n; response: L10n; ownerKey: string; sourceId?: string }[] = [
  { ownerKey: 'role.mechanism', risk: { en: 'Oracle and last mile: the chain sees flows, not real delivery', ja: 'オラクルとラストマイル:チェーンに見えるのはお金の流れで、実際の支援ではありません' },
    response: { en: 'AI pre-check, staked validators, random beneficiary calls and ZK eligibility. We claim that it cuts monitoring costs and makes diversion detectable, not that asymmetry is zero.', ja: 'AIの事前チェック、ステーク済みバリデーター、受益者への無作為の電話確認、ZK資格証明で対応します。「監視コストを下げ、流用を検出できるようにする」と主張し、「情報の非対称性がゼロになる」とは主張しません。' } },
  { ownerKey: 'role.tech', risk: { en: 'Privacy: data on a public chain cannot be deleted', ja: 'プライバシー:パブリックチェーン上のデータは削除できません' },
    response: { en: 'Only hashes and Merkle roots go on chain. Personal data stays with the city and the NPO.', ja: 'オンチェーンに載せるのはハッシュとマークルルートだけです。個人情報は市とNPOが管理します。' } },
  { ownerKey: 'role.ux', risk: { en: 'Elderly donors and UX', ja: '高齢の寄付者と使いやすさ' },
    response: { en: 'Yen on-ramp, large text, Japanese UI, and no wallet needed to donate.', ja: '円のオンランプ、大きな文字、日本語の画面を用意し、寄付にウォレットは不要です。' } },
  { ownerKey: 'role.legal', sourceId: 'jpyccap', risk: { en: 'JPYC limits and regulation', ja: 'JPYCの上限と規制' },
    response: { en: 'Payment Services Act rules apply to stablecoin issuers. JPYC issuance and redemption were capped at ¥1m per day at launch. TSG may count as a crypto asset under Japanese law and needs legal review.', ja: 'ステーブルコインの発行者には資金決済法が適用されます。JPYCの発行と償還は、開始時に1日100万円までに制限されていました。TSGは日本法で暗号資産にあたる可能性があり、法的な確認が必要です。' } },
  { ownerKey: 'role.token', risk: { en: 'Token volatility and velocity', ja: 'トークンの価格変動と流通速度' },
    response: { en: 'Donations stay in JPYC. Stakes lower f and V. The reserve stabilises the price.', ja: '寄付はJPYCのまま保たれます。ステークがfとVを下げ、準備金が価格を安定させます。' } },
  { ownerKey: 'role.mechanism', risk: { en: 'Validator collusion and Sybil attacks', ja: 'バリデーターの共謀とシビル攻撃' },
    response: { en: 'Stakes, random selection, rotation, KYC for validators and slashing.', ja: 'ステーク、無作為の選出、交代制、バリデーターの本人確認、没収で対応します。' } },
  { ownerKey: 'role.token', risk: { en: 'Overhead myth: NPOs starved of admin money', ja: '間接費の誤解:NPOの管理費が足りなくなる' },
    response: { en: 'Allow a capped admin share per tranche and make it transparent.', ja: 'トランシェごとに上限つきの管理費を認め、それを公開します。' } },
  { ownerKey: 'role.legal', risk: { en: 'Municipalities may not cooperate', ja: '自治体の協力が得られない可能性' },
    response: { en: 'Start with one pilot city. Fall back to NPO-signed beneficiary lists with random checks.', ja: 'まず一つの自治体で実証を始めます。難しい場合は、NPOが署名した受益者リストと無作為の確認で代替します。' } },
]

export const glossary: { term: L10n; def: L10n }[] = [
  { term: { en: 'Gienkin (義援金)', ja: '義援金' }, def: { en: 'Donations distributed equally to victims through public committees.', ja: '公的な配分委員会を通じて、被災者に公平に配られる寄付です。' } },
  { term: { en: 'Shienkin (支援金)', ja: '支援金' }, def: { en: 'Donations to groups doing relief work.', ja: '支援活動を行う団体への寄付です。' } },
  { term: { en: 'Disaster damage certificate (罹災証明書)', ja: '罹災証明書' }, def: { en: 'A municipal certificate of disaster damage.', ja: '自治体が発行する、災害による被害の証明書です。' } },
  { term: { en: 'JPYC', ja: 'JPYC' }, def: { en: 'A yen stablecoin.', ja: '日本円のステーブルコインです。' } },
  { term: { en: 'SBT', ja: 'SBT' }, def: { en: 'Soulbound (non-transferable) token.', ja: 'ソウルバウンドトークン。譲渡できないトークンです。' } },
  { term: { en: 'ZK proof', ja: 'ZK証明(ゼロ知識証明)' }, def: { en: 'Proves a statement is true without revealing the data behind it.', ja: '元のデータを明かさずに、ある主張が正しいことを証明します。' } },
  { term: { en: 'Merkle root', ja: 'マークルルート' }, def: { en: 'One hash that summarises a list.', ja: 'リスト全体を要約する一つのハッシュです。' } },
  { term: { en: 'Escrow', ja: 'エスクロー' }, def: { en: 'Money held by a contract until conditions are met.', ja: '条件が満たされるまで、コントラクトが預かるお金です。' } },
  { term: { en: 'Stake', ja: 'ステーク' }, def: { en: 'Collateral that can be slashed.', ja: '没収される可能性のある担保です。' } },
  { term: { en: 'Velocity', ja: '流通速度' }, def: { en: 'How often a token changes hands per year.', ja: 'トークンが1年間に何回持ち主を変えるかを表します。' } },
  { term: { en: 'Float', ja: 'フロート' }, def: { en: 'The share of tokens actually circulating.', ja: '実際に流通しているトークンの割合です。' } },
]

export const loops: { id: string; kind: 'R' | 'B'; nodes: L10n[]; signs: ('+' | '-')[]; note: L10n }[] = [
  { id: 'R1', kind: 'R', signs: ['+', '+', '+', '+', '+'],
    nodes: [
      { en: 'Verified delivery', ja: '検証済みの支援' }, { en: 'Trust Badge score', ja: 'トラストバッジのスコア' }, { en: 'Donor trust', ja: '寄付者の信頼' },
      { en: 'Donations', ja: '寄付' }, { en: 'Campaigns', ja: 'キャンペーン' },
    ],
    note: { en: 'Reinforcing loop: more verified delivery brings more trust, more donations and more delivery.', ja: '自己強化ループ:検証済みの支援が増えると、信頼と寄付が増え、さらに支援が増えます。' } },
  { id: 'B1', kind: 'B', signs: ['+', '-', '+', '+'],
    nodes: [
      { en: 'TSG price', ja: 'TSGの価格' }, { en: 'Cost of staking', ja: 'ステークのコスト' }, { en: 'Small NPOs joining', ja: '参加する小さなNPO' }, { en: 'Campaigns and stake demand', ja: 'キャンペーンとステーク需要' },
    ],
    note: { en: 'Balancing loop: a higher price makes stakes costly and keeps small NPOs out. The stake support fund dampens this.', ja: 'バランスループ:価格が上がるとステークが高くなり、小さなNPOが参加しにくくなります。ステーク支援基金がこの影響を和らげます。' } },
]
