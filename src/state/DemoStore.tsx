import { createContext, useContext, useEffect, useMemo, useReducer, type Dispatch, type ReactNode } from 'react'
import { badgeContract, campaigns as seedCampaigns, npos as seedNpos, seedTxs, stakeContract, supportFund, SUPPORT_LOAN_TSG } from '../data/demo.ts'
import type { Campaign, Npo, Tx } from '../data/types.ts'

// Demo state: everything is simulated in the browser and saved to localStorage.

export interface Donation { campaignId: string; amount: number; wallet: string; method: 'yen' | 'jpyc'; time: string }
export interface DemoState { campaigns: Campaign[]; npos: Npo[]; txs: Tx[]; lastDonation: Donation | null }

export type Action =
  | { type: 'donate'; donation: Donation }
  | { type: 'runValidatorReview'; campaignId: string; index: number; time: string }
  | { type: 'postStake'; npoId: string; amount: number; time: string }
  | { type: 'applySupport'; npoId: string; time: string }
  | { type: 'claimMilestone'; campaignId: string; index: number; evidenceText: string; time: string }
  | { type: 'resetDemo' }

const STORAGE_KEY = 'tsunagu.demo.v1'
const BADGE_GAIN = 5

export function levelFromScore(score: number): Npo['badgeLevel'] {
  return score >= 90 ? 5 : score >= 60 ? 4 : score >= 40 ? 3 : score >= 20 ? 2 : 1
}
export const LEVEL_FLOORS = [0, 20, 40, 60, 90]

function initial(): DemoState {
  return { campaigns: structuredClone(seedCampaigns), npos: structuredClone(seedNpos), txs: [...seedTxs], lastDonation: null }
}

function load(): DemoState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as DemoState
      if (Array.isArray(parsed.campaigns) && Array.isArray(parsed.npos) && Array.isArray(parsed.txs)) return parsed
    }
  } catch {
    /* fall through to a fresh demo */
  }
  return initial()
}

function reducer(state: DemoState, a: Action): DemoState {
  switch (a.type) {
    case 'donate': {
      const d = a.donation
      const c = state.campaigns.find((x) => x.id === d.campaignId)
      if (!c) return state
      return {
        ...state,
        lastDonation: d,
        campaigns: state.campaigns.map((x) => (x.id === c.id ? { ...x, raisedJPYC: x.raisedJPYC + d.amount, donors: x.donors + 1 } : x)),
        txs: [...state.txs, { campaignId: c.id, kind: 'donate', from: d.wallet, to: c.escrow, amount: d.amount, asset: 'JPYC', time: d.time }],
      }
    }
    case 'runValidatorReview': {
      const c = state.campaigns.find((x) => x.id === a.campaignId)
      const tr = c?.tranches.find((x) => x.index === a.index)
      const npo = state.npos.find((x) => x.id === c?.npoId)
      if (!c || !tr || !npo || tr.status === 'released') return state
      const score = Math.min(100, npo.badgeScore + BADGE_GAIN)
      return {
        ...state,
        campaigns: state.campaigns.map((x) =>
          x.id !== c.id ? x : { ...x, tranches: x.tranches.map((y) => (y.index !== a.index ? y : { ...y, status: 'released', validatorVotes: ['approve', 'approve', 'approve'], zkVerified: true })) },
        ),
        npos: state.npos.map((x) => (x.id !== npo.id ? x : { ...x, badgeScore: score, badgeLevel: levelFromScore(score) })),
        txs: [
          ...state.txs,
          { campaignId: c.id, kind: 'release', from: c.escrow, to: npo.wallet, amount: tr.amountJPYC, asset: 'JPYC', time: a.time },
          { campaignId: c.id, kind: 'mint', from: badgeContract, to: npo.wallet, amount: score, asset: 'SBT', time: a.time },
        ],
      }
    }
    case 'postStake': {
      const npo = state.npos.find((x) => x.id === a.npoId)
      if (!npo || a.amount <= 0) return state
      return {
        ...state,
        npos: state.npos.map((x) => (x.id !== npo.id ? x : { ...x, stakeTSG: x.stakeTSG + a.amount })),
        txs: [...state.txs, { campaignId: npo.id, kind: 'stake', from: npo.wallet, to: stakeContract, amount: a.amount, asset: 'TSG', time: a.time }],
      }
    }
    case 'applySupport': {
      const npo = state.npos.find((x) => x.id === a.npoId)
      if (!npo || npo.supportLoanTSG > 0) return state
      return {
        ...state,
        npos: state.npos.map((x) => (x.id !== npo.id ? x : { ...x, supportLoanTSG: SUPPORT_LOAN_TSG })),
        txs: [...state.txs, { campaignId: npo.id, kind: 'stake', from: supportFund, to: stakeContract, amount: SUPPORT_LOAN_TSG, asset: 'TSG', time: a.time }],
      }
    }
    case 'claimMilestone':
      return {
        ...state,
        campaigns: state.campaigns.map((x) =>
          x.id !== a.campaignId ? x : { ...x, tranches: x.tranches.map((y) => (y.index !== a.index ? y : { ...y, status: 'review', evidenceText: a.evidenceText, aiRiskScore: 0, aiFlags: undefined, validatorVotes: ['pending', 'pending', 'pending'] })) },
        ),
      }
    case 'resetDemo':
      return initial()
  }
}

const Ctx = createContext<{ state: DemoState; dispatch: Dispatch<Action> } | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* the demo still works without storage */
    }
  }, [state])
  const value = useMemo(() => ({ state, dispatch }), [state])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useDemo() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useDemo must be used inside DemoProvider')
  const { state, dispatch } = ctx
  return {
    state,
    dispatch,
    campaign: (id?: string) => state.campaigns.find((c) => c.id === id),
    npo: (id?: string) => state.npos.find((n) => n.id === id),
    txsFor: (id: string) => state.txs.filter((t) => t.campaignId === id),
  }
}
