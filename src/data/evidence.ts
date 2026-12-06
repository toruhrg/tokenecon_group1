import type { L10n } from '../i18n/types.ts'
import type { Evidence } from '../lib/audit.ts'

// Fictional evidence packs for the AI audit demo (demo data).
const approvedVendors = ['Sora Wholesale Foods', 'Minami Gas Supply', 'Shelter Kitchen Rentals', 'Minami-Sora Transport Co-op']
const base = { claimedAmount: 2_000_000, approvedVendors, expectedCategories: ['food', 'fuel', 'equipment', 'transport'], disasterDate: '2027-02-14', deadline: '2027-03-21' }
const payouts = [
  { wallet: 'wallet-B01', amount: 120_000, staffLinked: false },
  { wallet: 'wallet-B02', amount: 80_000, staffLinked: false },
]

export interface EvidenceSet { id: string; label: L10n; evidence: Evidence }

export const evidenceSets: EvidenceSet[] = [
  {
    id: 'hidamari-3-original',
    label: { en: 'Hidamari Relief Kitchen, tranche 3 (first upload)', ja: 'ひだまり炊き出し隊 第3回分(最初の提出)' },
    evidence: { ...base, payouts, receipts: [
      { invoice: 'A-1040', vendor: 'Sora Wholesale Foods', date: '2027-03-09', amount: 620_000, category: 'food' },
      { invoice: 'A-1041', vendor: 'Minami Gas Supply', date: '2027-03-10', amount: 180_000, category: 'fuel' },
      { invoice: 'A-1042', vendor: 'Sora Wholesale Foods', date: '2027-03-12', amount: 540_000, category: 'food' },
      { invoice: 'A-1042', vendor: 'Sora Wholesale Foods', date: '2027-03-12', amount: 540_000, category: 'food' },
      { invoice: 'A-1043', vendor: 'Shelter Kitchen Rentals', date: '2027-03-14', amount: 260_000, category: 'equipment' },
    ] },
  },
  {
    id: 'hidamari-3-corrected',
    label: { en: 'Hidamari Relief Kitchen, tranche 3 (corrected receipt)', ja: 'ひだまり炊き出し隊 第3回分(訂正後の領収書)' },
    evidence: { ...base, payouts, receipts: [
      { invoice: 'A-1040', vendor: 'Sora Wholesale Foods', date: '2027-03-09', amount: 620_000, category: 'food' },
      { invoice: 'A-1041', vendor: 'Minami Gas Supply', date: '2027-03-10', amount: 180_000, category: 'fuel' },
      { invoice: 'A-1042', vendor: 'Sora Wholesale Foods', date: '2027-03-12', amount: 540_000, category: 'food' },
      { invoice: 'A-1043', vendor: 'Shelter Kitchen Rentals', date: '2027-03-14', amount: 260_000, category: 'equipment' },
      { invoice: 'A-1044', vendor: 'Minami-Sora Transport Co-op', date: '2027-03-15', amount: 200_000, category: 'transport' },
    ] },
  },
  {
    id: 'test-bad-claim',
    label: { en: 'Test case: a bad claim (not a real campaign)', ja: 'テスト用:問題のある申請(実在のキャンペーンではありません)' },
    evidence: { ...base, payouts: [
      { wallet: 'wallet-B03', amount: 150_000, staffLinked: false },
      { wallet: 'wallet-S01', amount: 300_000, staffLinked: true },
    ], receipts: [
      { invoice: 'T-0001', vendor: 'Sora Wholesale Foods', date: '2027-03-08', amount: 700_000, category: 'food' },
      { invoice: 'T-0002', vendor: 'Unlisted Trading Y.K.', date: '2027-03-11', amount: 450_000, category: 'food' },
      { invoice: 'T-0003', vendor: 'Minami Gas Supply', date: '2027-02-10', amount: 400_000, category: 'fuel' },
    ] },
  },
]
