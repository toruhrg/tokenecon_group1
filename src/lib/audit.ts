// Rule-based first-pass audit, following .claude/skills/relief-audit-agent/SKILL.md.
// In the final version an AI agent skill does this work; here the rules run in the browser.

export interface Receipt {
  invoice: string
  vendor: string
  date: string // ISO date
  amount: number
  category: string
}
export interface Payout {
  wallet: string
  amount: number
  staffLinked: boolean
}
export interface Evidence {
  claimedAmount: number
  receipts: Receipt[]
  payouts: Payout[]
  approvedVendors: string[]
  expectedCategories: string[]
  disasterDate: string
  deadline: string
}
export type FlagType = 'total' | 'duplicate' | 'vendor' | 'insider' | 'timing' | 'fit'
export interface AuditFlag {
  type: FlagType
  detail: string // invoice number, vendor name, wallet id or amount
}
export interface AuditResult {
  total: number
  riskScore: number
  level: 'low' | 'medium' | 'high'
  flags: AuditFlag[]
  recommendation: 'proceed' | 'hold'
}

const POINTS: Record<FlagType, number> = { insider: 40, duplicate: 30, total: 20, vendor: 15, timing: 10, fit: 10 }

export function runAudit(e: Evidence): AuditResult {
  const flags: AuditFlag[] = []
  const total = e.receipts.reduce((a, r) => a + r.amount, 0) + e.payouts.reduce((a, p) => a + p.amount, 0)

  if (Math.abs(total - e.claimedAmount) > 0.02 * e.claimedAmount) {
    flags.push({ type: 'total', detail: String(total) })
  }
  const seenInvoice = new Set<string>()
  const seenCombo = new Set<string>()
  const reported = new Set<string>()
  for (const r of e.receipts) {
    const combo = `${r.vendor}|${r.amount}|${r.date}`
    if ((seenInvoice.has(r.invoice) || seenCombo.has(combo)) && !reported.has(r.invoice)) {
      flags.push({ type: 'duplicate', detail: r.invoice })
      reported.add(r.invoice)
    }
    seenInvoice.add(r.invoice)
    seenCombo.add(combo)
  }
  for (const vendor of new Set(e.receipts.map((r) => r.vendor))) {
    if (!e.approvedVendors.includes(vendor)) flags.push({ type: 'vendor', detail: vendor })
  }
  for (const p of e.payouts) {
    if (p.staffLinked) flags.push({ type: 'insider', detail: p.wallet })
  }
  for (const r of e.receipts) {
    if (r.date < e.disasterDate || r.date > e.deadline) flags.push({ type: 'timing', detail: r.invoice })
  }
  const receiptTotal = e.receipts.reduce((a, r) => a + r.amount, 0)
  const offTopic = e.receipts.filter((r) => !e.expectedCategories.includes(r.category)).reduce((a, r) => a + r.amount, 0)
  if (receiptTotal > 0 && offTopic > receiptTotal / 2) flags.push({ type: 'fit', detail: String(offTopic) })

  const riskScore = Math.min(100, flags.reduce((a, f) => a + POINTS[f.type], 0))
  const level = riskScore >= 60 ? 'high' : riskScore >= 30 ? 'medium' : 'low'
  return { total, riskScore, level, flags, recommendation: level === 'high' ? 'hold' : 'proceed' }
}
