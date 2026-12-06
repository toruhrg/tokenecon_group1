import type { L10n } from '../i18n/types.ts'

export interface Npo { id: string; name: L10n; blurb: L10n; badgeLevel: 1 | 2 | 3 | 4 | 5; badgeScore: number; pastCampaigns: number; verifiedDeliveryRate: number; stakeTSG: number; supportLoanTSG: number; wallet: string }
export type TrancheStatus = 'released' | 'review' | 'flagged' | 'locked'
export type Vote = 'approve' | 'reject' | 'pending'
export interface Tranche { index: number; amountJPYC: number; milestone: L10n; status: TrancheStatus; evidenceText?: string; aiRiskScore?: number; aiFlags?: L10n[]; validatorVotes: Vote[]; zkVerified: boolean; dueDate: string }
export type Category = 'food' | 'housing' | 'elderly'
export interface Campaign { id: string; npoId: string; title: L10n; summary: L10n; category: Category; goalJPYC: number; raisedJPYC: number; donors: number; tranches: Tranche[]; disasterId: string; escrow: string }
export interface Tx { campaignId: string; from: string; to: string; amount: number; asset: 'JPYC' | 'TSG' | 'SBT'; kind: 'donate' | 'stake' | 'release' | 'slash' | 'mint'; time: string }
export interface Proposal { id: string; title: L10n; detail: L10n; type: 'optimistic' | 'approval' | 'ratification'; forPct: number; againstPct: number; vetoPct?: number; endsInDays: number; status: 'active' | 'passed' | 'vetoed' }
export interface Source { id: string; label: string; url: string }
export interface Validator { id: string; name: L10n; role: L10n; stakeTSG: number }
