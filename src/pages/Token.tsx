import { useState } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'
import { Callout, Icon, PageHeader, Section, SourceNote } from '../components/ui.tsx'
import { allocations, loops } from '../data/content.ts'
import { valuation } from '../lib/economics.ts'
import { formatNumber, formatYen } from '../lib/format.ts'
import { useT } from '../i18n/useT.ts'
import type { Key } from '../i18n/I18nProvider.tsx'

// Inputs in display units: D in bn yen, s/r/fee/margin in %, M in million tokens, profit override in bn yen.
interface Inputs { D: number; s: number; M: number; f: number; V: number; r: number; n: number; fee: number; margin: number; profit?: number }
const BASE: Inputs = { D: 100, s: 2, M: 100, f: 0.5, V: 10, r: 30, n: 5, fee: 1, margin: 50 }
const SCENARIOS: { id: string; key: Key; v: Inputs }[] = [
  { id: 'low', key: 'calc.sc.low', v: { ...BASE, s: 1, V: 20 } },
  { id: 'base', key: 'calc.sc.base', v: BASE },
  { id: 'high', key: 'calc.sc.high', v: { ...BASE, s: 5, V: 5 } },
  { id: 'quiet', key: 'calc.sc.quiet', v: { ...BASE, D: 10 } },
  { id: 'prof', key: 'calc.sc.prof', v: { D: 23.5, s: 100, M: 100, f: 0.5, V: 0.25, r: 20, n: 10, fee: 0, margin: 0, profit: 14 } },
]
const FIELDS: { id: keyof Inputs; key: Key; unit: Key | null; step: number; min: number }[] = [
  { id: 'D', key: 'calc.in.D', unit: 'calc.unit.bn', step: 1, min: 0 },
  { id: 's', key: 'calc.in.s', unit: 'calc.unit.pct', step: 0.5, min: 0 },
  { id: 'M', key: 'calc.in.M', unit: 'calc.unit.mTokens', step: 10, min: 1 },
  { id: 'f', key: 'calc.in.f', unit: null, step: 0.05, min: 0.01 },
  { id: 'V', key: 'calc.in.V', unit: 'calc.unit.perYear', step: 1, min: 0.01 },
  { id: 'r', key: 'calc.in.r', unit: 'calc.unit.pct', step: 5, min: 1 },
  { id: 'n', key: 'calc.in.n', unit: 'calc.unit.years', step: 1, min: 0 },
  { id: 'fee', key: 'calc.in.fee', unit: 'calc.unit.pct', step: 0.5, min: 0 },
  { id: 'margin', key: 'calc.in.margin', unit: 'calc.unit.pct', step: 5, min: 0 },
]

function Calculator() {
  const { t, lang } = useT()
  const [scenario, setScenario] = useState('base')
  const [v, setV] = useState<Inputs>(BASE)
  const isProf = v.profit !== undefined
  const out = valuation({ D: v.D * 1e9, s: v.s / 100, Mstar: v.M * 1e6, f: v.f, V: v.V, r: v.r / 100, n: v.n, fee: v.fee / 100, margin: v.margin / 100, profitOverride: isProf ? v.profit! * 1e9 : undefined })
  const y = (n: number) => formatYen(n, lang)
  const growth = `(1 + ${formatNumber(v.r / 100)})^${v.n}`

  const lines: { label: Key; formula: string; value: string; strong?: boolean }[] = [
    { label: 'calc.out.Y', formula: `D × s = ${y(v.D * 1e9)} × ${formatNumber(v.s)}%`, value: y(out.Y) },
    { label: 'calc.out.utility', formula: `Y / (f × V) = ${y(out.Y)} / (${formatNumber(v.f)} × ${formatNumber(v.V)})`, value: y(out.utilityTarget) },
    { label: 'calc.out.utilityPer', formula: `${y(out.utilityTarget)} / ${formatNumber(v.M * 1e6)}`, value: y(out.utilityPerToken) },
    { label: 'calc.out.utilityPV', formula: `${y(out.utilityTarget)} / ${growth}`, value: y(out.utilityPV) },
    isProf
      ? { label: 'calc.out.profitGiven', formula: t('calc.out.profitGiven.note'), value: y(out.profit) }
      : { label: 'calc.out.profit', formula: `Y × ${formatNumber(v.fee)}% × ${formatNumber(v.margin)}% = ${y(out.revenue)} × ${formatNumber(v.margin)}%`, value: y(out.profit) },
    { label: 'calc.out.platformPV', formula: `${y(out.profit)} / ${formatNumber(v.r / 100)} / ${growth}`, value: y(out.platformPV) },
    { label: 'calc.out.total', formula: `${y(out.utilityPV)} + ${y(out.platformPV)}`, value: y(out.totalPV), strong: true },
    { label: 'calc.out.totalPer', formula: `${y(out.totalPV)} / ${formatNumber(v.M * 1e6)}`, value: y(out.totalPerToken), strong: true },
  ]

  const shown = isProf ? lines.filter((l) => l.label !== 'calc.out.utilityPer' && l.label !== 'calc.out.totalPer') : lines

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label={t('calc.scenarios')}>
        {SCENARIOS.map((s) => (
          <button key={s.id} type="button" className="btn btn-secondary" aria-pressed={scenario === s.id} onClick={() => { setScenario(s.id); setV(s.v) }}>{t(s.key)}</button>
        ))}
      </div>
      {isProf && <Callout tone="amber"><p>{t('calc.prof.note')}</p></Callout>}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="card grid grid-cols-2 content-start gap-3">
          {FIELDS.filter((f) => !(isProf && (f.id === 'fee' || f.id === 'margin'))).map((f) => (
            <label key={f.id} htmlFor={`c-${f.id}`} className="flex flex-col gap-1">
              <span className="text-[0.82rem] font-semibold leading-tight">{t(f.key)}</span>
              <span className="flex items-center gap-1.5">
                <input id={`c-${f.id}`} className="field tabnum !px-2" type="number" inputMode="decimal" step={f.step} min={f.min} value={v[f.id] ?? 0}
                  onChange={(e) => { setScenario('custom'); setV({ ...v, [f.id]: Math.max(f.min, Number(e.target.value) || 0) }) }} />
                {f.unit && <span className="w-12 shrink-0 text-[0.78rem] text-muted">{t(f.unit)}</span>}
              </span>
            </label>
          ))}
        </div>
        <div className="card flex flex-col !p-0" aria-live="polite">
          {shown.map((l) => (
            <div key={l.label} className={`flex flex-col gap-0.5 border-b border-line px-4 py-2.5 last:border-b-0 ${l.strong ? 'bg-teal-soft' : ''}`}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[0.92rem] font-semibold">{t(l.label)}</span>
                <span className={`tabnum whitespace-nowrap font-bold text-navy ${l.strong ? 'text-[1.25rem]' : 'text-[1.05rem]'}`}>{l.value}</span>
              </div>
              <span className="tabnum text-[0.8rem] text-muted">{l.formula}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Token() {
  const { t, tl } = useT()
  const assets: { icon: string; name: string; type: Key; role: Key }[] = [
    { icon: 'yen', name: 'JPYC', type: 'token.jpyc.type', role: 'token.jpyc.role' },
    { icon: 'lock', name: 'TSG', type: 'token.tsg.type', role: 'token.tsg.role' },
    { icon: 'shield', name: t('common.trustBadge'), type: 'token.badge.type', role: 'token.badge.role' },
  ]
  const drivers: Key[] = ['token.driver.1', 'token.driver.2', 'token.driver.3', 'token.driver.4']
  const takeaways: Key[] = ['token.take.1', 'token.take.2', 'token.take.3']

  return (
    <>
      <PageHeader eyebrow={t('token.eyebrow')} title={t('token.title')} lead={t('token.lead')} />

      <Section title={t('token.assets.title')}>
        <div className="grid gap-3 md:grid-cols-3">
          {assets.map((a) => (
            <div key={a.name} className="card flex flex-col gap-1.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-soft text-teal-dark"><Icon name={a.icon} className="h-6 w-6" /></span>
              <h3 className="m-0 text-[1.15rem] font-bold">{a.name}</h3>
              <p className="m-0 text-[0.85rem] font-semibold text-teal-dark">{t(a.type)}</p>
              <p className="m-0 text-[0.95rem]">{t(a.role)}</p>
            </div>
          ))}
        </div>
        <Callout tone="navy" title={t('token.why.title')}><p>{t('token.why.text')}</p></Callout>
      </Section>

      <Section title={t('token.alloc.title')} lead={t('token.alloc.lead')}>
        <div className="card grid items-center gap-4 md:grid-cols-[260px_1fr]">
          <div className="mx-auto h-[240px] w-full max-w-[260px]" role="img" aria-label={t('token.alloc.title')}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={allocations.map((a) => ({ name: tl(a.name), value: a.pct }))} dataKey="value" nameKey="name" innerRadius={58} outerRadius={110} startAngle={90} endAngle={-270} stroke="#fff" strokeWidth={2} isAnimationActive={false}>
                  {allocations.map((a) => <Cell key={a.colour} fill={a.colour} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {allocations.map((a) => (
              <li key={a.colour} className="flex gap-2.5">
                <span className="mt-1.5 h-4 w-4 shrink-0 rounded" style={{ background: a.colour }} aria-hidden="true" />
                <span className="flex flex-col"><span className="font-bold text-navy"><span className="tabnum">{a.pct}%</span> {tl(a.name)}</span><span className="text-[0.88rem] text-muted">{tl(a.note)}</span></span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="card">
            <h3 className="m-0 text-[1.05rem] font-bold">{t('token.float.title')}</h3>
            <p className="mb-0 mt-1 text-[0.95rem]">{t('token.float.text')}</p>
          </div>
          <div className="card">
            <h3 className="m-0 text-[1.05rem] font-bold">{t('token.drivers.title')}</h3>
            <ul className="list-disc mb-0 mt-1 pl-5 text-[0.95rem]">{drivers.map((d) => <li key={d}>{t(d)}</li>)}</ul>
          </div>
        </div>
      </Section>

      <Section title={t('calc.title')} lead={t('calc.lead')}>
        <div className="card flex flex-col gap-1 !py-3 text-[0.95rem]">
          <p className="m-0"><strong>{t('calc.formula.utility')}</strong> <span className="tabnum">p = (D × s) / (M* × f × V)</span></p>
          <p className="m-0"><strong>{t('calc.formula.platform')}</strong> <span className="tabnum">PV = (profit / r) / (1 + r)^n</span></p>
        </div>
        <Calculator />
        <div className="card flex flex-col gap-1 text-[0.88rem]">
          <p className="m-0 font-bold text-navy">{t('calc.assume.title')}</p>
          <p className="m-0">{t('calc.assume.D')}</p>
          <div className="flex flex-wrap gap-x-4"><SourceNote id="ishikawa" /><SourceNote id="gjplus2024" /><SourceNote id="satofuru" /></div>
          <p className="m-0">{t('calc.assume.s')}</p>
          <div><SourceNote id="docomo" /></div>
          <p className="m-0">{t('calc.assume.other')}</p>
        </div>
        <ol className="list-decimal m-0 flex flex-col gap-1 pl-5">{takeaways.map((k) => <li key={k}>{t(k)}</li>)}</ol>
      </Section>

      <Section title={t('loop.title')} lead={t('loop.lead')}>
        <div className="grid gap-3 md:grid-cols-2">
          {loops.map((l) => (
            <div key={l.id} className="card flex flex-col gap-2">
              <h3 className="m-0 flex items-center gap-2 text-[1.05rem] font-bold">
                <span className={`inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-white ${l.kind === 'R' ? 'bg-teal-dark' : 'bg-amber-dark'}`}>{l.id}</span>
                {t(l.kind === 'R' ? 'loop.reinforcing' : 'loop.balancing')}
              </h3>
              <ol className="m-0 flex list-none flex-col gap-0 p-0">
                {l.nodes.map((n, i) => (
                  <li key={i} className="flex flex-col items-start">
                    <span className="rounded-xl border border-line bg-paper px-3 py-1.5 font-semibold text-navy">{tl(n)}</span>
                    <span className="tabnum ml-4 flex items-center gap-1 py-0.5 text-[0.85rem] font-bold text-muted" aria-label={l.signs[i] === '+' ? t('loop.plus') : t('loop.minus')}>
                      <span aria-hidden="true">↓</span>
                      <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-white ${l.signs[i] === '+' ? 'bg-teal-dark' : 'bg-danger'}`}>{l.signs[i] === '+' ? '+' : '−'}</span>
                      {i === l.nodes.length - 1 && <span className="font-normal">{t('loop.back', { node: tl(l.nodes[0]) })}</span>}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="m-0 text-[0.92rem] text-muted">{tl(l.note)}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
