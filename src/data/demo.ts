import { pseudoAddress } from '../lib/hash.ts'
import { brand } from '../config/brand.ts'
import type { Campaign, Npo, Proposal, Tx, Validator } from './types.ts'

// Everything in this file is fictional demo data (docs/PROJECT_BRIEF.md section 12).

export const disaster = { id: 'minami-sora-2027', date: '2027-02-14', magnitude: 'M7.1' }

/** Stake needed in TSG: 0.9 * T / p in yen, converted at the demo TSG price. */
export const DETECTION_P = 0.5
export function requiredStakeTSG(trancheJPYC: number, p = DETECTION_P): number {
  return Math.round((0.9 * trancheJPYC) / p / brand.demoTsgPriceYen)
}

export const stakeContract = pseudoAddress('contract:stake')
export const badgeContract = pseudoAddress('contract:trust-badge')
export const supportFund = pseudoAddress('contract:stake-support-fund')
export const SUPPORT_LOAN_TSG = 300_000

export const npos: Npo[] = [
  { id: 'hidamari', name: { en: 'Hidamari Relief Kitchen', ja: 'ひだまり炊き出し隊' },
    blurb: { en: 'Hot meals at shelters. Three past campaigns, all verified.', ja: '避難所で温かい食事を届けます。過去3回のキャンペーンはすべて検証済みです。' },
    badgeLevel: 4, badgeScore: 82, pastCampaigns: 3, verifiedDeliveryRate: 0.97, stakeTSG: 900_000, supportLoanTSG: 0, wallet: pseudoAddress('npo:hidamari') },
  { id: 'sora', name: { en: 'Sora Home Repair Team', ja: 'そら住まい修繕チーム' },
    blurb: { en: 'Cleanup and temporary repairs. One past campaign.', ja: '片付けと応急修理を行います。過去のキャンペーンは1回です。' },
    badgeLevel: 2, badgeScore: 34, pastCampaigns: 1, verifiedDeliveryRate: 0.9, stakeTSG: 1_350_000, supportLoanTSG: 0, wallet: pseudoAddress('npo:sora') },
  { id: 'kizuna', name: { en: 'Kizuna Care Link', ja: 'きずなケアリンク' },
    blurb: { en: 'A new NPO. Check-ins on elderly people in temporary housing.', ja: '新しいNPOです。仮設住宅で暮らす高齢者の見守りを行います。' },
    badgeLevel: 1, badgeScore: 5, pastCampaigns: 0, verifiedDeliveryRate: 0, stakeTSG: 150_000, supportLoanTSG: 0, wallet: pseudoAddress('npo:kizuna') },
]

const ev = (id: string, k: number) => `evidence:${id}:tranche-${k}:receipts+photos`

export const campaigns: Campaign[] = [
  {
    id: 'hidamari', npoId: 'hidamari', category: 'food', disasterId: disaster.id, escrow: pseudoAddress('escrow:hidamari'),
    title: { en: 'Hot meals for Minami-Sora shelters', ja: 'みなみそら地域の避難所に温かい食事を' },
    summary: { en: 'Kitchens at shelters serve hot meals every day for people who lost their homes.', ja: '住まいを失った方のために、避難所の炊き出しで毎日温かい食事を提供します。' },
    goalJPYC: 8_000_000, raisedJPYC: 6_420_000, donors: 1284,
    tranches: [
      { index: 1, amountJPYC: 2_000_000, status: 'released', dueDate: '2027-02-21', evidenceText: ev('hidamari', 1), aiRiskScore: 5, validatorVotes: ['approve', 'approve', 'approve'], zkVerified: true,
        milestone: { en: 'Set up kitchens at 3 shelters and serve the first 5,000 meals', ja: '3か所の避難所に炊き出し拠点を設置し、最初の5,000食を提供' } },
      { index: 2, amountJPYC: 2_000_000, status: 'released', dueDate: '2027-03-07', evidenceText: ev('hidamari', 2), aiRiskScore: 10, validatorVotes: ['approve', 'approve', 'reject'], zkVerified: true,
        milestone: { en: 'Serve 15,000 hot meals in total', ja: '累計15,000食の温かい食事を提供' } },
      { index: 3, amountJPYC: 2_000_000, status: 'flagged', dueDate: '2027-03-21', evidenceText: ev('hidamari', 3), aiRiskScore: 50, validatorVotes: ['pending', 'pending', 'pending'], zkVerified: false,
        aiFlags: [
          { en: 'Duplicate invoice #A-1042 (¥540,000, Sora Wholesale Foods)', ja: '請求書 #A-1042 が重複しています(54万円、Sora Wholesale Foods)' },
          { en: 'Receipts and payouts add up to ¥2,340,000, but the claim is ¥2,000,000', ja: '領収書と給付の合計は234万円ですが、申請額は200万円です' },
        ],
        milestone: { en: 'Serve 30,000 meals in total and add 2 mobile kitchens', ja: '累計30,000食を提供し、移動式キッチンを2台追加' } },
      { index: 4, amountJPYC: 2_000_000, status: 'locked', dueDate: '2027-04-11', validatorVotes: ['pending', 'pending', 'pending'], zkVerified: false,
        milestone: { en: 'Hand the kitchens over to local groups and publish the final report', ja: '炊き出し拠点を地元団体に引き継ぎ、最終報告書を公開' } },
    ],
  },
  {
    id: 'sora', npoId: 'sora', category: 'housing', disasterId: disaster.id, escrow: pseudoAddress('escrow:sora'),
    title: { en: 'Cleanup and roof repairs for damaged homes', ja: '被災した住宅の片付けと屋根の応急修理' },
    summary: { en: 'Volunteers clear debris and cover damaged roofs so families can return home sooner.', ja: 'ボランティアががれきを片付け、傷んだ屋根を覆い、家族が早く自宅に戻れるようにします。' },
    goalJPYC: 12_000_000, raisedJPYC: 5_150_000, donors: 763,
    tranches: [
      { index: 1, amountJPYC: 3_000_000, status: 'released', dueDate: '2027-02-24', evidenceText: ev('sora', 1), aiRiskScore: 0, validatorVotes: ['approve', 'approve', 'approve'], zkVerified: true,
        milestone: { en: 'Clear debris from 40 homes', ja: '40軒の住宅からがれきを撤去' } },
      { index: 2, amountJPYC: 3_000_000, status: 'review', dueDate: '2027-03-14', evidenceText: ev('sora', 2), aiRiskScore: 15, validatorVotes: ['approve', 'pending', 'pending'], zkVerified: false,
        milestone: { en: 'Temporary roof repairs for 60 homes', ja: '60軒の屋根を応急修理' } },
      { index: 3, amountJPYC: 3_000_000, status: 'locked', dueDate: '2027-04-04', validatorVotes: ['pending', 'pending', 'pending'], zkVerified: false,
        milestone: { en: 'Repair 120 homes in total and train 30 local volunteers', ja: '累計120軒を修理し、地元ボランティア30人を育成' } },
      { index: 4, amountJPYC: 3_000_000, status: 'locked', dueDate: '2027-05-02', validatorVotes: ['pending', 'pending', 'pending'], zkVerified: false,
        milestone: { en: 'Finish repairs and publish the final report', ja: '修理を完了し、最終報告書を公開' } },
    ],
  },
  {
    id: 'kizuna', npoId: 'kizuna', category: 'elderly', disasterId: disaster.id, escrow: pseudoAddress('escrow:kizuna'),
    title: { en: 'Check-ins for elderly people in temporary housing', ja: '仮設住宅で暮らす高齢者の見守り' },
    summary: { en: 'Weekly visits and phone calls so that nobody in temporary housing is left alone.', ja: '仮設住宅で誰も孤立しないように、毎週の訪問と電話で見守ります。' },
    goalJPYC: 4_000_000, raisedJPYC: 1_180_000, donors: 212,
    tranches: [
      { index: 1, amountJPYC: 1_000_000, status: 'locked', dueDate: '2027-03-07', validatorVotes: ['pending', 'pending', 'pending'], zkVerified: false,
        milestone: { en: 'Visit 150 elderly residents and set up a phone line', ja: '高齢者150人を訪問し、電話相談窓口を開設' } },
      { index: 2, amountJPYC: 1_000_000, status: 'locked', dueDate: '2027-04-04', validatorVotes: ['pending', 'pending', 'pending'], zkVerified: false,
        milestone: { en: 'Weekly visits for 300 residents', ja: '300人への毎週の訪問' } },
      { index: 3, amountJPYC: 1_000_000, status: 'locked', dueDate: '2027-05-02', validatorVotes: ['pending', 'pending', 'pending'], zkVerified: false,
        milestone: { en: 'Open 2 community rooms', ja: '交流スペースを2か所開設' } },
      { index: 4, amountJPYC: 1_000_000, status: 'locked', dueDate: '2027-06-06', validatorVotes: ['pending', 'pending', 'pending'], zkVerified: false,
        milestone: { en: 'Hand over to the local welfare council and publish the final report', ja: '地元の社会福祉協議会に引き継ぎ、最終報告書を公開' } },
    ],
  },
]

const donor = (n: number) => pseudoAddress('donor:' + n)
const tx = (campaignId: string, kind: Tx['kind'], from: string, to: string, amount: number, asset: Tx['asset'], time: string): Tx => ({ campaignId, kind, from, to, amount, asset, time })
const [h, s, k] = campaigns
const [nh, ns, nk] = npos

export const seedTxs: Tx[] = [
  tx('hidamari', 'stake', nh.wallet, stakeContract, 900_000, 'TSG', '2027-02-15T02:10:00Z'),
  tx('hidamari', 'donate', donor(1), h.escrow, 10_000, 'JPYC', '2027-02-15T04:32:00Z'),
  tx('hidamari', 'donate', donor(2), h.escrow, 5_000, 'JPYC', '2027-02-15T05:01:00Z'),
  tx('hidamari', 'release', h.escrow, nh.wallet, 2_000_000, 'JPYC', '2027-02-21T08:45:00Z'),
  tx('hidamari', 'mint', badgeContract, nh.wallet, 77, 'SBT', '2027-02-21T08:46:00Z'),
  tx('hidamari', 'donate', donor(3), h.escrow, 30_000, 'JPYC', '2027-02-27T11:20:00Z'),
  tx('hidamari', 'release', h.escrow, nh.wallet, 2_000_000, 'JPYC', '2027-03-06T07:15:00Z'),
  tx('hidamari', 'mint', badgeContract, nh.wallet, 82, 'SBT', '2027-03-06T07:16:00Z'),
  tx('sora', 'stake', ns.wallet, stakeContract, 1_350_000, 'TSG', '2027-02-16T01:05:00Z'),
  tx('sora', 'donate', donor(4), s.escrow, 3_000, 'JPYC', '2027-02-16T09:40:00Z'),
  tx('sora', 'donate', donor(5), s.escrow, 50_000, 'JPYC', '2027-02-18T03:12:00Z'),
  tx('sora', 'release', s.escrow, ns.wallet, 3_000_000, 'JPYC', '2027-02-24T06:30:00Z'),
  tx('sora', 'mint', badgeContract, ns.wallet, 34, 'SBT', '2027-02-24T06:31:00Z'),
  tx('kizuna', 'stake', nk.wallet, stakeContract, 150_000, 'TSG', '2027-02-18T02:00:00Z'),
  tx('kizuna', 'donate', donor(6), k.escrow, 5_000, 'JPYC', '2027-02-19T10:25:00Z'),
  tx('kizuna', 'donate', donor(7), k.escrow, 1_000, 'JPYC', '2027-02-20T12:48:00Z'),
]

export const validators: Validator[] = [
  { id: 'v1', name: { en: 'Validator 01', ja: 'バリデーター01' }, role: { en: 'Certified accountant', ja: '公認会計士' }, stakeTSG: 60_000 },
  { id: 'v2', name: { en: 'Validator 02', ja: 'バリデーター02' }, role: { en: 'Social Welfare Council staff', ja: '社会福祉協議会の職員' }, stakeTSG: 50_000 },
  { id: 'v3', name: { en: 'Validator 03', ja: 'バリデーター03' }, role: { en: 'Local volunteer leader', ja: '地元ボランティアのリーダー' }, stakeTSG: 50_000 },
  { id: 'v4', name: { en: 'Validator 04', ja: 'バリデーター04' }, role: { en: 'Tax accountant', ja: '税理士' }, stakeTSG: 55_000 },
  { id: 'v5', name: { en: 'Validator 05', ja: 'バリデーター05' }, role: { en: 'Disaster relief coordinator', ja: '災害支援コーディネーター' }, stakeTSG: 50_000 },
]

export const proposals: Proposal[] = [
  { id: 'TIP-12', type: 'optimistic', status: 'active', forPct: 94, againstPct: 6, vetoPct: 6, endsInDays: 3,
    title: { en: 'Raise the stake ratio from 1.8× to 2.0× of the tranche', ja: 'ステーク比率をトランシェの1.8倍から2.0倍に引き上げる' },
    detail: { en: 'Optimistic approval. It passes unless 20% of delegated TSG vetoes it within 7 days.', ja: 'オプティミスティック承認です。7日以内に委任されたTSGの20%が拒否しないかぎり可決されます。' } },
  { id: 'TIP-13', type: 'approval', status: 'active', forPct: 71, againstPct: 29, endsInDays: 5,
    title: { en: 'Approve validator: Minami-Sora Social Welfare Council staff member', ja: 'バリデーターの承認:みなみそら社会福祉協議会の職員' },
    detail: { en: 'Approval voting. Voters can approve as many candidates as they like, which avoids vote-splitting.', ja: '承認投票です。投票者は何人でも候補者を承認できるので、票割れを防げます。' } },
  { id: 'TIP-14', type: 'ratification', status: 'active', forPct: 83, againstPct: 17, endsInDays: 21,
    title: { en: 'Emergency Council released 2,000,000 TSG from the reserve. Ratify?', ja: '緊急評議会が準備金から200万TSGを放出しました。追認しますか?' },
    detail: { en: 'Ratification vote. If the DAO does not ratify within 30 days, the Council is removed.', ja: '追認投票です。DAOが30日以内に追認しない場合、評議会は解任されます。' } },
]
