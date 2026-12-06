import { useState } from 'react'
import { Link } from 'react-router'
import { BadgeShields, Callout, Icon, PageHeader, Progress, Section, Stat, StatusChip, useSha } from '../components/ui.tsx'
import { brand } from '../config/brand.ts'
import { DETECTION_P, SUPPORT_LOAN_TSG } from '../data/demo.ts'
import { requiredStake } from '../lib/economics.ts'
import { formatNumber, formatYen } from '../lib/format.ts'
import { useT } from '../i18n/useT.ts'
import { LEVEL_FLOORS, useDemo } from '../state/DemoStore.tsx'

export default function NpoDashboard() {
  const { t, tl, lang } = useT()
  const { state, dispatch } = useDemo()
  const [npoId, setNpoId] = useState('kizuna')
  const [p, setP] = useState(DETECTION_P)
  const [post, setPost] = useState(50_000)
  const [file, setFile] = useState('')
  const [notes, setNotes] = useState('')
  const [claimed, setClaimed] = useState(false)

  const n = state.npos.find((x) => x.id === npoId)!
  const c = state.campaigns.find((x) => x.npoId === npoId)!
  const T = c.tranches[0].amountJPYC
  const price = brand.demoTsgPriceYen
  const needYenAtP = requiredStake({ p, T })
  const required = Math.round(requiredStake({ p: DETECTION_P, T }) / price)
  const staked = n.stakeTSG + n.supportLoanTSG
  const shortfall = Math.max(0, required - staked)
  const stakeOk = shortfall === 0
  const pending = c.tranches.find((x) => x.status === 'review' || x.status === 'flagged')
  const nextTranche = pending ? undefined : c.tranches.find((x) => x.status === 'locked')
  const evidenceText = file || notes ? `evidence:${c.id}:tranche-${nextTranche?.index}:${file}:${notes}` : undefined
  const evidenceHash = useSha(evidenceText)
  const nextFloor = LEVEL_FLOORS[n.badgeLevel] ?? 100
  const now = () => new Date().toISOString()

  return (
    <>
      <PageHeader eyebrow={t('npo.eyebrow')} title={t('npo.title')} lead={t('npo.lead')} demo />

      <div className="card mb-6 flex flex-col gap-3">
        <label htmlFor="n-role" className="flex flex-col gap-1">
          <span className="font-semibold">{t('npo.viewAs')}</span>
          <select id="n-role" className="field" value={npoId} onChange={(e) => { setNpoId(e.target.value); setClaimed(false) }}>
            {state.npos.map((x) => <option key={x.id} value={x.id}>{tl(x.name)}</option>)}
          </select>
        </label>
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
          <Stat label={t('common.trustBadge')} value={<BadgeShields level={n.badgeLevel} compact />} />
          <Stat label={t('npo.ownStake')} value={`${formatNumber(n.stakeTSG)} TSG`} />
          <Stat label={t('npo.loan')} value={`${formatNumber(n.supportLoanTSG)} TSG`} />
          <Stat label={t('npo.required')} value={`${formatNumber(required)} TSG`} sub={`≈ ${formatYen(required * price, lang)}`} />
        </div>
      </div>

      <Section title={t('npo.stake.title')} lead={t('npo.stake.lead')}>
        <div className="grid gap-3 lg:grid-cols-2">
          <div className="card flex flex-col gap-2">
            <label htmlFor="n-p" className="flex flex-col">
              <span className="flex justify-between font-semibold"><span>{t('game.p')}</span><span className="tabnum text-navy">{p.toFixed(2)}</span></span>
              <input id="n-p" type="range" min={0.2} max={1} step={0.05} value={p} onChange={(e) => setP(Number(e.target.value))} />
            </label>
            <p className="tabnum m-0 text-[0.95rem]">0.9 × T / p = 0.9 × {formatNumber(T)} / {p.toFixed(2)} = <strong>{formatYen(needYenAtP, lang)}</strong></p>
            <p className="tabnum m-0 text-[0.95rem]">{t('npo.stake.inTsg', { x: formatNumber(Math.round(needYenAtP / price)), price })}</p>
            <p className="m-0 text-[0.85rem] text-muted">{t('npo.stake.protocol', { p: DETECTION_P, x: formatNumber(required) })}</p>
          </div>
          <div className="card flex flex-col gap-2.5">
            <Progress value={staked} max={required} label={t('npo.stake.progress')} />
            <p className="tabnum m-0"><strong>{formatNumber(staked)}</strong> / {formatNumber(required)} TSG</p>
            {stakeOk ? (
              <p className="m-0 flex items-center gap-1.5 font-bold text-teal-dark"><Icon name="check" />{t('npo.stake.ok')}</p>
            ) : (
              <>
                <p className="m-0 font-semibold text-amber-dark">{t('npo.stake.short', { x: formatNumber(shortfall) })}</p>
                <label htmlFor="n-post" className="flex flex-col">
                  <span className="flex justify-between font-semibold"><span>{t('npo.stake.amount')}</span><span className="tabnum text-navy">{formatNumber(Math.min(post, shortfall))} TSG</span></span>
                  <input id="n-post" type="range" min={10_000} max={Math.max(10_000, shortfall)} step={10_000} value={Math.min(post, shortfall)} onChange={(e) => setPost(Number(e.target.value))} />
                </label>
                <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: 'postStake', npoId, amount: Math.min(post, shortfall), time: now() })}><Icon name="lock" />{t('npo.stake.post')}</button>
              </>
            )}
          </div>
        </div>
      </Section>

      <Section title={t('npo.support.title')} lead={t('npo.support.lead')}>
        <div className="card flex flex-col gap-2">
          {n.supportLoanTSG > 0 ? (
            <p className="m-0 flex items-center gap-1.5 font-bold text-teal-dark"><Icon name="check" />{t('npo.support.done', { x: formatNumber(n.supportLoanTSG) })}</p>
          ) : stakeOk ? (
            <p className="m-0">{t('npo.support.notNeeded')}</p>
          ) : (
            <>
              <p className="m-0">{t('npo.support.offer', { x: formatNumber(SUPPORT_LOAN_TSG) })}</p>
              <button type="button" className="btn btn-secondary self-start" onClick={() => dispatch({ type: 'applySupport', npoId, time: now() })}>{t('npo.support.apply')}</button>
            </>
          )}
          <p className="m-0 text-[0.85rem] text-muted">{t('npo.support.note')}</p>
        </div>
      </Section>

      <Section title={t('npo.claim.title')} lead={t('npo.claim.lead')}>
        <div className="card flex flex-col gap-3">
          {pending ? (
            <>
              <p className="m-0 flex flex-wrap items-center gap-2"><span className="font-bold text-navy">{t('detail.tranche', { n: pending.index })}</span><StatusChip status={pending.status} /></p>
              <p className="m-0">{claimed ? t('npo.claim.sent') : t('npo.claim.pending')}</p>
              <Link to={`/campaigns/${c.id}`} className="btn btn-primary self-start">{t('npo.claim.goReview')} <Icon name="arrow" /></Link>
            </>
          ) : nextTranche ? (
            <>
              <p className="m-0"><span className="font-bold text-navy">{t('detail.tranche', { n: nextTranche.index })}:</span> {tl(nextTranche.milestone)} <span className="tabnum">({formatNumber(nextTranche.amountJPYC)} JPYC)</span></p>
              {!stakeOk && <Callout tone="amber"><p>{t('npo.claim.needStake')}</p></Callout>}
              <label htmlFor="n-file" className="flex flex-col gap-1">
                <span className="font-semibold">{t('npo.claim.file')}</span>
                <input id="n-file" className="field" value={file} onChange={(e) => setFile(e.target.value)} placeholder="receipts-march.pdf" autoComplete="off" />
              </label>
              <label htmlFor="n-notes" className="flex flex-col gap-1">
                <span className="font-semibold">{t('npo.claim.notes')}</span>
                <textarea id="n-notes" className="field min-h-[90px]" value={notes} onChange={(e) => setNotes(e.target.value)} />
              </label>
              <p className="m-0 text-[0.9rem]"><strong>{t('detail.evidence')}:</strong> <span className="mono">{evidenceHash ? '0x' + evidenceHash : t('npo.claim.hashEmpty')}</span></p>
              <button type="button" className="btn btn-primary self-start" disabled={!stakeOk || !file.trim()}
                onClick={() => { dispatch({ type: 'claimMilestone', campaignId: c.id, index: nextTranche.index, evidenceText: evidenceText!, time: now() }); setClaimed(true); setFile(''); setNotes('') }}>
                <Icon name="doc" />{t('npo.claim.submit')}
              </button>
              <p className="m-0 text-[0.85rem] text-muted">{t('npo.claim.note')}</p>
            </>
          ) : (
            <p className="m-0 flex items-center gap-1.5 font-bold text-teal-dark"><Icon name="check" />{t('npo.claim.allDone')}</p>
          )}
        </div>
      </Section>

      <Section title={t('npo.badge.title')} lead={t('npo.badge.lead')}>
        <div className="card flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <BadgeShields level={n.badgeLevel} />
            <span className="tabnum font-bold text-navy">{n.badgeScore} / 100</span>
          </div>
          <Progress value={n.badgeScore} max={100} label={t('detail.badgeScore')} />
          <p className="tabnum m-0 text-[0.92rem]">{n.badgeLevel < 5 ? t('npo.badge.next', { level: n.badgeLevel + 1, x: nextFloor - n.badgeScore }) : t('npo.badge.max')}</p>
          <p className="m-0 flex items-center gap-1.5 text-[0.85rem] text-muted"><Icon name="lock" className="h-4 w-4" />{t('npo.badge.soulbound')}</p>
        </div>
      </Section>
    </>
  )
}
