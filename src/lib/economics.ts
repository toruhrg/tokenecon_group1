// Pure formulas for the trust game and the token valuation (course definitions).

export type NpoReply = 'deliver' | 'divert'
export type DonorReply = 'give' | 'dontGive'

/** The NPO delivers if and only if p * (S + R) >= 0.9 * T. */
export function npoBestReply({ p, S, R, T }: { p: number; S: number; R: number; T: number }): NpoReply {
  return p * (S + R) >= 0.9 * T - 1e-9 ? 'deliver' : 'divert'
}

export function donorBestReply(npoReply: NpoReply): DonorReply {
  return npoReply === 'deliver' ? 'give' : 'dontGive'
}

/** Smallest stake that makes delivering the best reply. */
export function requiredStake({ p, T, R = 0 }: { p: number; T: number; R?: number }): number {
  if (p <= 0) return Infinity
  return Math.max(0, (0.9 * T) / p - R)
}

/** Utility value of all tokens in the target year: D * s / (f * V). */
export function utilityValueTotal({ D, s, f, V }: { D: number; s: number; f: number; V: number }): number {
  return (D * s) / (f * V)
}

/** Utility value per token: p = (D * s) / (M* * f * V). */
export function utilityValuePerToken(D: number, s: number, Mstar: number, f: number, V: number): number {
  return (D * s) / (Mstar * f * V)
}

export function presentValue(x: number, r: number, n: number): number {
  return x / (1 + r) ** n
}

/** Income approach: perpetuity profit / r, discounted n years back to today. */
export function platformValuePV({ profit, r, n }: { profit: number; r: number; n: number }): number {
  return profit / r / (1 + r) ** n
}

export interface ValuationInput {
  D: number // yearly disaster donations in yen
  s: number // platform share (0 to 1)
  Mstar: number // token supply
  f: number // float factor
  V: number // velocity per year
  r: number // discount rate (0 to 1)
  n: number // years to the target year
  fee: number // fee rate on donations released (0 to 1)
  margin: number // profit margin (0 to 1)
  profitOverride?: number // yearly profit given directly (professor's example)
}

export function valuation(i: ValuationInput) {
  const Y = i.D * i.s
  const utilityTarget = utilityValueTotal(i)
  const utilityPerToken = utilityTarget / i.Mstar
  const utilityPV = presentValue(utilityTarget, i.r, i.n)
  const revenue = Y * i.fee
  const profit = i.profitOverride ?? revenue * i.margin
  const platformPV = platformValuePV({ profit, r: i.r, n: i.n })
  const totalPV = utilityPV + platformPV
  return { Y, utilityTarget, utilityPerToken, utilityPV, revenue, profit, platformPV, totalPV, totalPerToken: totalPV / i.Mstar }
}
