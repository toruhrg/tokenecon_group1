import { describe, expect, it } from 'vitest'
import { donorBestReply, npoBestReply, platformValuePV, presentValue, requiredStake, utilityValuePerToken, valuation } from './economics.ts'
import { buildMerkleTree, getProof, verifyProof } from './merkle.ts'
import { tally } from './voting.ts'
import { runAudit } from './audit.ts'
import { formatYen } from './format.ts'
import { evidenceSets } from '../data/evidence.ts'
import { certificates } from '../data/certificates.ts'

describe('trust game', () => {
  it('delivers with 4 tranches and a stake of 45', () => {
    expect(npoBestReply({ p: 0.5, S: 45, R: 0, T: 25 })).toBe('deliver')
  })
  it('diverts with no escrow at the same stake', () => {
    expect(npoBestReply({ p: 0.5, S: 45, R: 0, T: 100 })).toBe('divert')
  })
  it('presets: no tools and ledger only still divert', () => {
    expect(npoBestReply({ p: 0, S: 0, R: 0, T: 100 })).toBe('divert')
    expect(npoBestReply({ p: 0.5, S: 0, R: 30, T: 100 })).toBe('divert')
    expect(donorBestReply('divert')).toBe('dontGive')
    expect(donorBestReply('deliver')).toBe('give')
  })
  it('required stake is 180 without escrow and 45 with 4 tranches', () => {
    expect(requiredStake({ p: 0.5, T: 100 })).toBeCloseTo(180)
    expect(requiredStake({ p: 0.5, T: 25 })).toBeCloseTo(45)
  })
})

describe('valuation', () => {
  it('base case utility value is 4 yen per token', () => {
    expect(utilityValuePerToken(1e11, 0.02, 1e8, 0.5, 10)).toBeCloseTo(4)
  })
  it("reproduces the professor's example (about 41.7bn)", () => {
    const utility = presentValue(23.5e9 / 0.125, 0.2, 10)
    const platform = platformValuePV({ profit: 14e9, r: 0.2, n: 10 })
    expect(utility / 1e9).toBeCloseTo(30.4, 1)
    expect(platform / 1e9).toBeCloseTo(11.3, 1)
    expect(Math.abs(utility + platform - 41.7e9)).toBeLessThan(0.1e9)
    const v = valuation({ D: 23.5e9, s: 1, Mstar: 1e8, f: 0.5, V: 0.25, r: 0.2, n: 10, fee: 0, margin: 0, profitOverride: 14e9 })
    expect(Math.abs(v.totalPV - 41.7e9)).toBeLessThan(0.1e9)
  })
  it('base PV total is about 116.7m yen', () => {
    const v = valuation({ D: 1e11, s: 0.02, Mstar: 1e8, f: 0.5, V: 10, r: 0.3, n: 5, fee: 0.01, margin: 0.5 })
    expect(v.Y).toBeCloseTo(2e9)
    expect(v.utilityTarget).toBeCloseTo(4e8)
    expect(v.profit).toBeCloseTo(1e7)
    expect(v.totalPV / 1e8).toBeCloseTo(1.167, 2)
    expect(v.totalPerToken).toBeCloseTo(1.17, 1)
  })
  it('scenarios give 1, 20 and 0.4 yen per token', () => {
    expect(utilityValuePerToken(1e11, 0.01, 1e8, 0.5, 20)).toBeCloseTo(1)
    expect(utilityValuePerToken(1e11, 0.05, 1e8, 0.5, 5)).toBeCloseTo(20)
    expect(utilityValuePerToken(1e10, 0.02, 1e8, 0.5, 10)).toBeCloseTo(0.4)
  })
})

describe('merkle', () => {
  it('every leaf proof verifies and a tampered leaf fails', async () => {
    const levels = await buildMerkleTree(certificates)
    const root = levels[levels.length - 1][0]
    expect(root).toMatch(/^[0-9a-f]{64}$/)
    for (let i = 0; i < certificates.length; i++) {
      const proof = getProof(levels, i)
      expect(await verifyProof(certificates[i], proof, root)).toBe(true)
      expect(await verifyProof(certificates[i] + 'x', proof, root)).toBe(false)
    }
  })
  it('handles an odd number of leaves', async () => {
    const leaves = ['a', 'b', 'c']
    const levels = await buildMerkleTree(leaves)
    const root = levels[levels.length - 1][0]
    for (let i = 0; i < leaves.length; i++) expect(await verifyProof(leaves[i], getProof(levels, i), root)).toBe(true)
  })
})

describe('voting rules (Lecture 6 example)', () => {
  it('majority picks A, Borda picks C, runoff picks B', () => {
    const r = tally(
      [
        { count: 4, ranking: ['A', 'C', 'B'] },
        { count: 3, ranking: ['B', 'C', 'A'] },
        { count: 2, ranking: ['C', 'B', 'A'] },
      ],
      ['A', 'B', 'C'],
    )
    expect(r.majority.winner).toBe('A')
    expect(r.borda.winner).toBe('C')
    expect(r.runoff.winner).toBe('B')
  })
})

describe('audit rules', () => {
  it('flags the duplicate invoice on Hidamari tranche 3 as medium risk', () => {
    const r = runAudit(evidenceSets[0].evidence)
    expect(r.flags.map((f) => f.type)).toEqual(['total', 'duplicate'])
    expect(r.flags[1].detail).toBe('A-1042')
    expect(r.riskScore).toBe(50)
    expect(r.level).toBe('medium')
  })
  it('passes the corrected evidence', () => {
    const r = runAudit(evidenceSets[1].evidence)
    expect(r.riskScore).toBe(0)
    expect(r.recommendation).toBe('proceed')
  })
  it('holds the test case with an insider payout', () => {
    const r = runAudit(evidenceSets[2].evidence)
    expect(r.level).toBe('high')
    expect(r.recommendation).toBe('hold')
  })
})

describe('yen format', () => {
  it('uses bn/m in English and oku/man in Japanese', () => {
    expect(formatYen(2e9, 'en')).toBe('¥2bn')
    expect(formatYen(4e8, 'en')).toBe('¥400m')
    expect(formatYen(4e8, 'ja')).toBe('4億円')
    expect(formatYen(1e7, 'ja')).toBe('1,000万円')
    expect(formatYen(5000, 'ja')).toBe('5,000円')
  })
})
