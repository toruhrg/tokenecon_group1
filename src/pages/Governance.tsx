import { useState } from 'react'
import { Callout, DemoPill, Icon, PageHeader, Section } from '../components/ui.tsx'
import { governanceCards, trustReasons } from '../data/content.ts'
import { proposals } from '../data/demo.ts'
import { tally } from '../lib/voting.ts'
import { useT } from '../i18n/useT.ts'
import type { Key } from '../i18n/I18nProvider.tsx'

const BALLOTS = [
  { count: 4, ranking: ['A', 'C', 'B'] },
  { count: 3, ranking: ['B', 'C', 'A'] },
  { count: 2, ranking: ['C', 'B', 'A'] },
]
const RULES: { id: 'majority' | 'borda' | 'runoff'; key: Key; note: Key }[] = [
  { id: 'majority', key: 'vote.rule.majority', note: 'vote.rule.majority.note' },
  { id: 'borda', key: 'vote.rule.borda', note: 'vote.rule.borda.note' },
  { id: 'runoff', key: 'vote.rule.runoff', note: 'vote.rule.runoff.note' },
]
const TYPE: Record<string, Key> = { optimistic: 'gov.type.optimistic', approval: 'gov.type.approval', ratification: 'gov.type.ratification' }

function VotingWidget() {
  const { t } = useT()
  const [rule, setRule] = useState<'majority' | 'borda' | 'runoff'>('majority')
  const result = tally(BALLOTS, ['A', 'B', 'C'])[rule]
  const max = Math.max(...Object.values(result.scores))
  return (
    <div className="card flex flex-col gap-3">
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-[0.92rem]">
        {BALLOTS.map((b) => (
          <li key={b.ranking.join('')} className="tabnum rounded-xl border border-line bg-paper px-3 py-1.5">{t('vote.voters', { n: b.count })}: <strong>{b.ranking.join(' > ')}</strong></li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t('vote.rules')}>
        {RULES.map((r) => <button key={r.id} type="button" className="btn btn-secondary" aria-pressed={rule === r.id} onClick={() => setRule(r.id)}>{t(r.key)}</button>)}
      </div>
      <p className="m-0 text-[0.92rem] text-muted">{t(RULES.find((r) => r.id === rule)!.note)}</p>
      <div className="flex flex-col gap-1.5" aria-live="polite">
        {Object.entries(result.scores).map(([c, score]) => (
          <div key={c} className="flex items-center gap-2">
            <span className="w-6 font-bold text-navy">{c}</span>
            <div className="h-7 flex-1 overflow-hidden rounded-lg bg-lock-soft">
              <div className={`h-full rounded-lg transition-[width] duration-300 ${c === result.winner ? 'bg-teal' : 'bg-[#9aa7b4]'}`} style={{ width: `${(score / max) * 100}%` }} />
            </div>
            <span className="tabnum w-8 text-right font-bold">{score}</span>
            <span className="w-20 text-[0.82rem] font-bold text-teal-dark">{c === result.winner ? t('vote.winner') : ''}</span>
          </div>
        ))}
      </div>
      <p className="m-0 font-semibold text-navy">{t('vote.point')}</p>
    </div>
  )
}

export default function Governance() {
  const { t, tl } = useT()
  return (
    <>
      <PageHeader eyebrow={t('gov.eyebrow')} title={t('gov.title')} lead={t('gov.lead')} />

      <Section title={t('gov.cards.title')}>
        <div className="grid gap-3 md:grid-cols-2">
          {governanceCards.map((c, i) => (
            <div key={i} className={`card flex flex-col gap-1.5 ${i === 1 ? 'md:row-span-3' : ''}`}>
              <h3 className="m-0 text-[1.1rem] font-bold">{tl(c.title)}</h3>
              <ul className="list-disc m-0 flex flex-col gap-1.5 pl-5 text-[0.95rem]">{c.points.map((p, j) => <li key={j}>{tl(p)}</li>)}</ul>
            </div>
          ))}
          <div className="card flex flex-col gap-1.5">
            <h3 className="m-0 text-[1.1rem] font-bold">{t('gov.trust.title')}</h3>
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[0.95rem]">
              {trustReasons.map((r, i) => <li key={i} className="flex items-start gap-2"><Icon name="check" className="mt-1 h-4 w-4 text-teal-dark" />{tl(r)}</li>)}
            </ul>
          </div>
        </div>
        <Callout tone="amber" title={t('gov.optimism.title')}><p>{t('gov.optimism.text')}</p></Callout>
      </Section>

      <Section title={t('gov.proposals.title')} lead={t('gov.proposals.lead')} demo>
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {proposals.map((p) => (
            <li key={p.id} className="card flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 text-[0.82rem] font-semibold">
                <span className="mono text-muted">{p.id}</span>
                <span className="rounded-full bg-sky-soft px-2.5 py-0.5 text-sky">{t(TYPE[p.type])}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-2.5 py-0.5 text-teal-dark"><Icon name="clock" className="h-3.5 w-3.5" />{t('gov.endsIn', { n: p.endsInDays })}</span>
              </div>
              <h3 className="m-0 text-[1.08rem] font-bold">{tl(p.title)}</h3>
              <p className="m-0 text-[0.92rem] text-muted">{tl(p.detail)}</p>
              {p.type === 'optimistic' ? (
                <div className="flex flex-col gap-1">
                  <div className="relative h-4 overflow-hidden rounded-full bg-lock-soft" role="img" aria-label={t('gov.veto', { n: p.vetoPct ?? 0 })}>
                    <div className="h-full bg-amber" style={{ width: `${p.vetoPct}%` }} />
                    <span className="absolute top-0 h-full w-0.5 bg-danger" style={{ left: '20%' }} />
                  </div>
                  <p className="tabnum m-0 text-[0.88rem]">{t('gov.veto', { n: p.vetoPct ?? 0 })}</p>
                </div>
              ) : (
                <div className="flex flex-col gap-1">
                  <div className="flex h-4 overflow-hidden rounded-full bg-lock-soft" role="img" aria-label={t('gov.tally', { a: p.forPct, b: p.againstPct })}>
                    <div className="h-full bg-teal" style={{ width: `${p.forPct}%` }} />
                    <div className="h-full bg-[#9aa7b4]" style={{ width: `${p.againstPct}%` }} />
                  </div>
                  <p className="tabnum m-0 text-[0.88rem]">{t('gov.tally', { a: p.forPct, b: p.againstPct })}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
        <DemoPill className="self-start" />
      </Section>

      <Section title={t('vote.title')} lead={t('vote.lead')}>
        <VotingWidget />
      </Section>
    </>
  )
}
