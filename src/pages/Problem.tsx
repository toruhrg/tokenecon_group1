import { useState } from 'react'
import { Callout, Icon, PageHeader, Section, SourceNote } from '../components/ui.tsx'
import { facts } from '../data/facts.ts'
import { donorBestReply, npoBestReply, requiredStake } from '../lib/economics.ts'
import { formatNumber } from '../lib/format.ts'
import { useT } from '../i18n/useT.ts'
import type { Key } from '../i18n/I18nProvider.tsx'

const TRANCHE_OPTIONS = [1, 2, 4, 5]
const PRESETS: { key: Key; p: number; S: number; R: number; n: number }[] = [
  { key: 'game.preset.none', p: 0, S: 0, R: 0, n: 1 },
  { key: 'game.preset.ledger', p: 0.5, S: 0, R: 30, n: 1 },
  { key: 'game.preset.tsunagu', p: 0.5, S: 45, R: 0, n: 4 },
]

function TrustGame() {
  const { t } = useT()
  const [p, setP] = useState(0.5)
  const [S, setS] = useState(45)
  const [R, setR] = useState(0)
  const [n, setN] = useState(4)
  const T = 100 / n
  const npo = npoBestReply({ p, S, R, T })
  const donor = donorBestReply(npo)
  const lhs = p * (S + R)
  const rhs = 0.9 * T
  const need = requiredStake({ p, T, R })
  const good = npo === 'deliver'
  const outcome = good ? 'deliver' : 'none'
  const isPreset = (x: (typeof PRESETS)[number]) => x.p === p && x.S === S && x.R === R && x.n === n

  const rows: { id: string; label: Key; donor: string; npo: string }[] = [
    { id: 'none', label: 'game.out.none', donor: '0', npo: '0' },
    { id: 'deliver', label: 'game.out.deliver', donor: '+20', npo: '+10' },
    { id: 'divert', label: 'game.out.divert', donor: '-100', npo: '+100' },
  ]

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="card flex flex-col gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t('game.presets')}>
          {PRESETS.map((x) => (
            <button key={x.key} type="button" className="btn btn-secondary" aria-pressed={isPreset(x)} onClick={() => { setP(x.p); setS(x.S); setR(x.R); setN(x.n) }}>
              {t(x.key)}
            </button>
          ))}
        </div>
        <label htmlFor="g-p" className="flex flex-col">
          <span className="flex justify-between font-semibold"><span>{t('game.p')}</span><span className="tabnum text-navy">{p.toFixed(2)}</span></span>
          <input id="g-p" type="range" min={0} max={1} step={0.05} value={p} onChange={(e) => setP(Number(e.target.value))} />
        </label>
        <label htmlFor="g-s" className="flex flex-col">
          <span className="flex justify-between font-semibold"><span>{t('game.S')}</span><span className="tabnum text-navy">{S}</span></span>
          <input id="g-s" type="range" min={0} max={200} step={5} value={S} onChange={(e) => setS(Number(e.target.value))} />
        </label>
        <label htmlFor="g-r" className="flex flex-col">
          <span className="flex justify-between font-semibold"><span>{t('game.R')}</span><span className="tabnum text-navy">{R}</span></span>
          <input id="g-r" type="range" min={0} max={100} step={5} value={R} onChange={(e) => setR(Number(e.target.value))} />
        </label>
        <div className="flex flex-col gap-1.5">
          <span className="flex justify-between font-semibold"><span>{t('game.tranches')}</span><span className="tabnum text-navy">T = {formatNumber(T)}</span></span>
          <div className="flex gap-2" role="group" aria-label={t('game.tranches')}>
            {TRANCHE_OPTIONS.map((k) => (
              <button key={k} type="button" className="btn btn-secondary flex-1 !px-2" aria-pressed={n === k} onClick={() => setN(k)}>{k}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3" aria-live="polite">
        <div className={`rounded-2xl border-2 p-4 ${good ? 'border-teal bg-teal-soft' : 'border-danger bg-danger-soft'}`}>
          <p className="m-0 text-[0.85rem] font-semibold text-muted">{t('game.inequality')}</p>
          <p className="tabnum m-0 text-[1.2rem] font-bold text-navy">
            p × (S + R) {good ? '≥' : '<'} 0.9 × T
          </p>
          <p className="tabnum m-0 text-[1.05rem]">
            {p.toFixed(2)} × ({S} + {R}) = <strong>{formatNumber(lhs)}</strong> {good ? '≥' : '<'} 0.9 × {formatNumber(T)} = <strong>{formatNumber(rhs)}</strong>
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-white p-3">
              <p className="m-0 text-[0.8rem] text-muted">{t('game.npoReply')}</p>
              <p className={`m-0 flex items-center gap-1 text-[1.1rem] font-bold ${good ? 'text-teal-dark' : 'text-danger'}`}><Icon name={good ? 'check' : 'x'} />{t(good ? 'game.deliver' : 'game.divert')}</p>
            </div>
            <div className="rounded-xl bg-white p-3">
              <p className="m-0 text-[0.8rem] text-muted">{t('game.donorReply')}</p>
              <p className={`m-0 flex items-center gap-1 text-[1.1rem] font-bold ${good ? 'text-teal-dark' : 'text-danger'}`}><Icon name={good ? 'check' : 'x'} />{t(donor === 'give' ? 'game.give' : 'game.dontGive')}</p>
            </div>
          </div>
          <p className="tabnum mb-0 mt-3 text-[0.92rem]">
            {Number.isFinite(need) ? t('game.needStake', { x: formatNumber(Math.ceil(need)) }) : t('game.needStakeNever')}
          </p>
        </div>

        <div className="card !p-0">
          <table className="w-full border-collapse text-left text-[0.95rem]">
            <caption className="px-4 pt-3 text-left text-[0.85rem] font-semibold text-muted">{t('game.payoffs')}</caption>
            <thead>
              <tr className="text-[0.82rem] text-muted">
                <th className="px-4 py-2 font-semibold">{t('game.outcome')}</th>
                <th className="px-2 py-2 text-right font-semibold">{t('game.donor')}</th>
                <th className="px-4 py-2 text-right font-semibold">{t('game.npo')}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className={`border-t border-line ${r.id === outcome ? 'bg-amber-soft font-bold' : ''}`}>
                  <td className="px-4 py-2.5">
                    {t(r.label)}
                    {r.id === outcome && <span className="ml-2 inline-block rounded-full bg-navy px-2 py-0.5 text-[0.72rem] font-semibold text-white">{t('game.equilibrium')}</span>}
                  </td>
                  <td className="tabnum px-2 py-2.5 text-right">{r.donor}</td>
                  <td className="tabnum px-4 py-2.5 text-right">{r.npo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="m-0 text-[0.92rem] text-muted">{good ? t('game.resultGood') : t('game.resultBad')}</p>
      </div>
    </div>
  )
}

export default function Problem() {
  const { t, tl } = useT()
  const channelRows: { label: Key; g: Key; s: Key }[] = [
    { label: 'problem.row.speed', g: 'problem.g.speed', s: 'problem.s.speed' },
    { label: 'problem.row.verify', g: 'problem.g.verify', s: 'problem.s.verify' },
    { label: 'problem.row.who', g: 'problem.g.who', s: 'problem.s.who' },
  ]
  return (
    <>
      <PageHeader eyebrow={t('problem.eyebrow')} title={t('problem.title')} lead={t('problem.lead')} />

      <Section title={t('problem.a.title')}>
        <div className="grid gap-3 sm:grid-cols-2">
          {(['g', 's'] as const).map((side) => (
            <div key={side} className="card flex flex-col gap-2">
              <h3 className="m-0 text-[1.1rem] font-bold">{t(side === 'g' ? 'problem.gienkin' : 'problem.shienkin')}</h3>
              <p className="m-0 text-[0.93rem] text-muted">{t(side === 'g' ? 'problem.gienkin.def' : 'problem.shienkin.def')}</p>
              <dl className="m-0 flex flex-col gap-1.5">
                {channelRows.map((r) => (
                  <div key={r.label} className="flex flex-col border-t border-line pt-1.5">
                    <dt className="text-[0.8rem] font-semibold text-muted">{t(r.label)}</dt>
                    <dd className="m-0">{t(side === 'g' ? r.g : r.s)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <SourceNote id="jcast2011" />
      </Section>

      <Section title={t('problem.b.title')} lead={t('problem.b.lead')}>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="card">
            <p className="m-0 text-[0.8rem] font-semibold uppercase tracking-wide text-teal-dark">{t('problem.before')}</p>
            <h3 className="m-0 text-[1.1rem] font-bold">{t('problem.adverse.title')}</h3>
            <p className="mb-0 mt-1">{t('problem.adverse.text')}</p>
          </div>
          <div className="card">
            <p className="m-0 text-[0.8rem] font-semibold uppercase tracking-wide text-teal-dark">{t('problem.after')}</p>
            <h3 className="m-0 text-[1.1rem] font-bold">{t('problem.moral.title')}</h3>
            <p className="mb-0 mt-1">{t('problem.moral.text')}</p>
          </div>
        </div>
        <p className="m-0">{t('problem.hansmann')} <SourceNote id="hansmann" /></p>
      </Section>

      <Section title={t('game.title')} lead={t('game.lead')}>
        <TrustGame />
        <Callout tone="navy"><p className="text-[1.05rem] font-semibold">{t('game.caption')}</p></Callout>
      </Section>

      <Section title={t('problem.d.title')} lead={t('problem.d.lead')}>
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {facts.map((f) => (
            <li key={f.id} className="card flex flex-col gap-1 !py-3">
              <p className="m-0">{tl(f.text)}</p>
              <SourceNote id={f.sourceId} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
