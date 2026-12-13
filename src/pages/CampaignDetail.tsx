import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { Addr, BadgeShields, Callout, DemoPill, Hash, Icon, PageHeader, Progress, Section, Stat, StatusChip } from '../components/ui.tsx'
import { brand } from '../config/brand.ts'
import { requiredStakeTSG, validators } from '../data/demo.ts'
import type { Tranche, Tx, Vote } from '../data/types.ts'
import { formatDate, formatDateTime, formatNumber, formatYen } from '../lib/format.ts'
import { useT } from '../i18n/useT.ts'
import type { Key } from '../i18n/I18nProvider.tsx'
import { useDemo } from '../state/DemoStore.tsx'

const VOTE: Record<Vote, { sym: string; cls: string; key: Key }> = {
  approve: { sym: '✓', cls: 'bg-teal-soft text-teal-dark border-teal/40', key: 'detail.vote.approve' },
  reject: { sym: '✗', cls: 'bg-danger-soft text-danger border-danger/30', key: 'detail.vote.reject' },
  pending: { sym: '·', cls: 'bg-lock-soft text-lock border-lock/30', key: 'detail.vote.pending' },
}
const KIND: Record<Tx['kind'], Key> = { donate: 'tx.donate', stake: 'tx.stake', release: 'tx.release', slash: 'tx.slash', mint: 'tx.mint' }

function Votes({ votes }: { votes: Vote[] }) {
  const { t } = useT()
  return (
    <span className="inline-flex gap-1" role="img" aria-label={votes.map((v) => t(VOTE[v].key)).join(', ')}>
      {votes.map((v, i) => <span key={i} className={`pop inline-flex h-7 w-7 items-center justify-center rounded-full border text-[0.95rem] font-bold ${VOTE[v].cls}`}>{VOTE[v].sym}</span>)}
    </span>
  )
}

function TrancheCard({ tr, campaignId, stakeOk }: { tr: Tranche; campaignId: string; stakeOk: boolean }) {
  const { t, tl, lang } = useT()
  const { dispatch } = useDemo()
  const [step, setStep] = useState(0) // 0 idle, 1..3 votes in, 4 done
  const [panel, setPanel] = useState<typeof validators>([])
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const open = tr.status === 'flagged' || tr.status === 'review'
  const reviewing = step > 0 && step < 4
  const canReview = open && (step === 0 || step === 4)
  const votes: Vote[] = reviewing ? [0, 1, 2].map((i) => (i < step ? 'approve' : 'pending')) : tr.validatorVotes

  function runReview() {
    setPanel([...validators].sort(() => Math.random() - 0.5).slice(0, 3))
    ;[1, 2, 3].forEach((k) => timers.current.push(window.setTimeout(() => setStep(k), k * 800)))
    timers.current.push(
      window.setTimeout(() => {
        dispatch({ type: 'runValidatorReview', campaignId, index: tr.index, time: new Date().toISOString() })
        setStep(4)
      }, 3300),
    )
  }

  const border = { released: 'border-l-teal', review: 'border-l-sky', flagged: 'border-l-amber', locked: 'border-l-lock/50' }[tr.status]

  return (
    <li className={`card flex flex-col gap-2 border-l-[6px] ${border}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-bold text-navy">{t('detail.tranche', { n: tr.index })}</span>
        <StatusChip status={tr.status} />
        <span className="tabnum ml-auto font-bold">{formatNumber(tr.amountJPYC)} JPYC</span>
      </div>
      <p className="m-0">{tl(tr.milestone)}</p>
      <p className="m-0 text-[0.85rem] text-muted">{t('detail.due')}: {formatDate(tr.dueDate, lang)}</p>

      {tr.status === 'locked' ? (
        <p className="m-0 text-[0.9rem] text-muted">{stakeOk ? t('detail.lockedNote') : t('detail.lockedStake')}</p>
      ) : (
        <dl className="m-0 grid grid-cols-1 gap-x-4 gap-y-1.5 text-[0.9rem] sm:grid-cols-2">
          <div className="flex flex-col"><dt className="text-[0.78rem] font-semibold text-muted">{t('detail.evidence')}</dt><dd className="m-0"><Hash text={tr.evidenceText} /></dd></div>
          <div className="flex flex-col"><dt className="text-[0.78rem] font-semibold text-muted">{t('detail.aiRisk')}</dt><dd className="tabnum m-0 font-semibold">{tr.aiRiskScore ?? 0} / 100 · {t((tr.aiRiskScore ?? 0) >= 60 ? 'audit.level.high' : (tr.aiRiskScore ?? 0) >= 30 ? 'audit.level.medium' : 'audit.level.low')}</dd></div>
          <div className="flex flex-col"><dt className="text-[0.78rem] font-semibold text-muted">{t('detail.validators')}</dt><dd className="m-0"><Votes votes={votes} /></dd></div>
          <div className="flex flex-col"><dt className="text-[0.78rem] font-semibold text-muted">{t('detail.zk')}</dt>
            <dd className="m-0">
              {tr.zkVerified
                ? <span className="inline-flex items-center gap-1 font-semibold text-teal-dark"><Icon name="key" className="h-4 w-4" />{t('detail.zk.ok')}</span>
                : <span className="inline-flex items-center gap-1 text-muted"><Icon name="clock" className="h-4 w-4" />{t('detail.zk.wait')}</span>}
            </dd>
          </div>
        </dl>
      )}

      {tr.status === 'flagged' && tr.aiFlags && (
        <div className="rounded-xl border border-amber-dark/40 bg-amber-soft p-3">
          <p className="m-0 flex items-center gap-1.5 font-bold text-amber-dark"><Icon name="flag" />{t('detail.flagged.title')}</p>
          <ul className="list-disc m-0 mt-1 pl-5 text-[0.92rem]">{tr.aiFlags.map((f, i) => <li key={i}>{tl(f)}</li>)}</ul>
          <p className="m-0 mt-1.5 text-[0.9rem]">{t('detail.flagged.next')}</p>
        </div>
      )}

      {reviewing && (
        <ul className="m-0 flex list-none flex-col gap-1 p-0 text-[0.9rem]" aria-live="polite">
          {panel.map((v, i) => (
            <li key={v.id} className="flex items-center gap-2">
              <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full border text-[0.85rem] font-bold ${VOTE[i < step ? 'approve' : 'pending'].cls}`}>{i < step ? '✓' : '·'}</span>
              <span>{tl(v.name)} ({tl(v.role)})</span>
              <span className="text-muted">{i < step ? t('detail.vote.approve') : t('detail.vote.checking')}</span>
            </li>
          ))}
        </ul>
      )}

      {canReview && (
        <button type="button" className="btn btn-primary self-start" onClick={runReview}><Icon name="users" />{t('detail.runReview')}</button>
      )}
      {reviewing && <p className="m-0 font-semibold text-sky" role="status">{t('detail.reviewing')}</p>}
      {step === 4 && !open && (
        <p className="pop m-0 flex items-center gap-1.5 font-bold text-teal-dark" role="status"><Icon name="check" />{t('detail.reviewDone')}</p>
      )}
    </li>
  )
}

export default function CampaignDetail() {
  const { id } = useParams()
  const { t, tl, lang } = useT()
  const { state, campaign, npo: findNpo, txsFor } = useDemo()
  const c = campaign(id)
  if (!c) return <Navigate to="/campaigns" replace />
  const n = findNpo(c.npoId)!

  const released = c.tranches.filter((x) => x.status === 'released').reduce((a, x) => a + x.amountJPYC, 0)
  const escrow = Math.max(0, c.raisedJPYC - released)
  const required = requiredStakeTSG(c.tranches[0].amountJPYC)
  const staked = n.stakeTSG + n.supportLoanTSG
  const stakeOk = staked >= required
  const txs = [...txsFor(c.id)].reverse()
  const mine = state.lastDonation?.campaignId === c.id ? state.lastDonation : null
  const flow = [
    { key: 'detail.flow.vendors' as Key, amount: released * 0.8 },
    { key: 'detail.flow.beneficiaries' as Key, amount: released * 0.1 },
    { key: 'detail.flow.admin' as Key, amount: released * 0.1 },
  ]

  return (
    <>
      <p className="m-0 mb-2"><Link to="/campaigns" className="inline-flex min-h-[44px] items-center">← {t('nav.campaigns')}</Link></p>
      <PageHeader title={tl(c.title)} lead={tl(c.summary)} demo />

      {mine && (
        <div className="mb-5">
          <Callout title={t('detail.mine.title')}>
            <p>{t('detail.mine.text', { amount: formatYen(mine.amount, lang) })}</p>
          </Callout>
        </div>
      )}

      <section className="card mb-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-[1.15rem] font-bold text-navy">{tl(n.name)}</span>
            <BadgeShields level={n.badgeLevel} />
            <span className="text-[0.9rem] text-muted">{tl(n.blurb)}</span>
          </div>
          <Link to={`/donate/${c.id}`} className="btn btn-primary"><Icon name="heart" />{t('detail.donate')}</Link>
        </div>
        <div className="flex flex-col gap-1.5">
          <Progress value={c.raisedJPYC} max={c.goalJPYC} label={t('campaigns.raised')} />
          <p className="tabnum m-0"><strong>{formatNumber(c.raisedJPYC)}</strong> / {formatNumber(c.goalJPYC)} JPYC · {t('detail.donors', { n: formatNumber(c.donors) })}</p>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
          <Stat label={t('detail.escrow')} value={`${formatNumber(escrow)} JPYC`} sub={<Addr value={c.escrow} />} />
          <Stat label={t('detail.released')} value={`${formatNumber(released)} JPYC`} />
          <Stat label={t('detail.stake')} value={`${formatNumber(staked)} TSG`} sub={`≈ ${formatYen(staked * brand.demoTsgPriceYen, lang)}`} />
          <Stat label={t('detail.badgeScore')} value={<span key={n.badgeScore} className="pop inline-block">{n.badgeScore} / 100</span>} sub={`${formatNumber(n.pastCampaigns)} ${t('detail.pastCampaigns')}`} />
        </div>
        {!stakeOk && (
          <div className="flex items-start gap-2 rounded-xl border border-amber-dark/40 bg-amber-soft p-3 text-[0.93rem]">
            <Icon name="alert" className="mt-0.5 h-5 w-5 text-amber-dark" />
            <p className="m-0 min-w-0 flex-1">{t('detail.stakeShort', { have: formatNumber(staked), need: formatNumber(required) })} <Link to="/npo">{t('detail.stakeShort.link')}</Link></p>
          </div>
        )}
      </section>

      <Section title={t('detail.timeline.title')} lead={t('detail.timeline.lead')}>
        <ol className="m-0 flex list-none flex-col gap-3 p-0">
          {c.tranches.map((tr) => <TrancheCard key={tr.index} tr={tr} campaignId={c.id} stakeOk={stakeOk} />)}
        </ol>
      </Section>

      <Section title={t('detail.flow.title')} lead={t('detail.flow.lead')} demo>
        <div className="card flex flex-col items-stretch gap-2 text-center lg:flex-row lg:items-center">
          {[
            { label: t('detail.flow.donors'), value: `${formatNumber(c.raisedJPYC)} JPYC`, cls: 'bg-sky-soft' },
            { label: t('detail.flow.escrow'), value: `${formatNumber(escrow)} JPYC`, cls: 'bg-lock-soft' },
            { label: tl(n.name), value: `${formatNumber(released)} JPYC`, cls: 'bg-teal-soft' },
          ].map((b, i) => (
            <div key={i} className="contents">
              <div className={`flex-1 rounded-xl p-3 ${b.cls}`}>
                <div className="text-[0.85rem] font-semibold text-muted">{b.label}</div>
                <div className="tabnum font-bold text-navy">{b.value}</div>
              </div>
              <span className="text-[1.3rem] font-bold text-teal-dark max-lg:rotate-90" aria-hidden="true">→</span>
            </div>
          ))}
          <div className="flex flex-1 flex-col gap-1.5">
            {flow.map((f) => (
              <div key={f.key} className="flex items-center justify-between gap-2 rounded-xl border border-line px-3 py-1.5 text-left text-[0.9rem]">
                <span>{t(f.key)}</span><span className="tabnum font-bold text-navy">{formatNumber(f.amount)}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title={t('detail.log.title')} lead={t('detail.log.lead')} demo>
        <div className="card scroll-x !p-0">
          <table className="w-full min-w-[620px] border-collapse text-left text-[0.86rem]">
            <thead>
              <tr className="text-[0.78rem] text-muted">
                {(['tx.kind', 'tx.amount', 'tx.from', 'tx.to', 'tx.time', 'tx.hash'] as Key[]).map((k) => <th key={k} className="px-3 py-2 font-semibold">{t(k)}</th>)}
              </tr>
            </thead>
            <tbody>
              {txs.map((x, i) => (
                <tr key={txs.length - i} className="border-t border-line">
                  <td className="px-3 py-2 font-semibold">{t(KIND[x.kind])}</td>
                  <td className="tabnum whitespace-nowrap px-3 py-2">{x.asset === 'SBT' ? t('tx.score', { n: x.amount }) : `${formatNumber(x.amount)} ${x.asset}`}</td>
                  <td className="px-3 py-2"><Addr value={x.from} /></td>
                  <td className="px-3 py-2"><Addr value={x.to} /></td>
                  <td className="whitespace-nowrap px-3 py-2">{formatDateTime(x.time, lang)}</td>
                  <td className="px-3 py-2"><Hash text={JSON.stringify(x)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link to={`/donate/${c.id}`} className="btn btn-primary"><Icon name="heart" />{t('detail.donate')}</Link>
          <DemoPill />
        </div>
      </Section>
    </>
  )
}
