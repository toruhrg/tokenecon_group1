import { useEffect, useState } from 'react'
import { Callout, Icon, PageHeader, Section } from '../components/ui.tsx'
import { certificates } from '../data/certificates.ts'
import { evidenceSets } from '../data/evidence.ts'
import { runAudit, type AuditFlag, type AuditResult } from '../lib/audit.ts'
import { shortHex } from '../lib/hash.ts'
import { buildMerkleTree, getProof, verifyProof, type ProofStep } from '../lib/merkle.ts'
import { formatNumber } from '../lib/format.ts'
import { useT } from '../i18n/useT.ts'
import type { Key } from '../i18n/I18nProvider.tsx'

function MerkleDemo() {
  const { t } = useT()
  const [levels, setLevels] = useState<string[][]>([])
  const [index, setIndex] = useState(2)
  const [text, setText] = useState(certificates[2])
  const [ok, setOk] = useState<boolean | null>(null)
  const root = levels.length ? levels[levels.length - 1][0] : ''
  const proof: ProofStep[] = levels.length ? getProof(levels, index) : []

  useEffect(() => {
    buildMerkleTree(certificates).then(setLevels).catch(() => setLevels([]))
  }, [])
  useEffect(() => {
    let alive = true
    if (!levels.length) return
    verifyProof(text, getProof(levels, index), levels[levels.length - 1][0]).then((r) => alive && setOk(r))
    return () => { alive = false }
  }, [levels, index, text])

  // Positions on the path from the chosen leaf to the root, per level.
  const path = levels.map((_, l) => Math.floor(index / 2 ** l))

  function tamper() {
    const last = text.slice(-1)
    setText(text.slice(0, -1) + (last === '9' ? '0' : last >= '0' && last <= '8' ? String(Number(last) + 1) : 'X'))
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="card flex flex-col gap-2">
        <h3 className="m-0 text-[1.08rem] font-bold">{t('merkle.step1')}</h3>
        <p className="m-0 text-[0.95rem]">{t('merkle.step1.text')}</p>
        <div className="scroll-x">
          <div className="flex min-w-[660px] flex-col-reverse gap-1.5">
            {levels.map((level, l) => (
              <div key={l} className="flex gap-1.5">
                {level.map((h, i) => {
                  const onPath = path[l] === i
                  const sibling = l < levels.length - 1 && (path[l] ^ 1) === i
                  return (
                    <div key={i} className={`mono flex-1 rounded-lg border px-1 py-1 text-center !text-[0.7rem] ${l === levels.length - 1 ? 'border-navy bg-navy text-white' : onPath ? 'border-teal bg-teal-soft font-bold text-teal-dark' : sibling ? 'border-amber-dark/50 bg-amber-soft text-amber-dark' : 'border-line bg-paper text-muted'}`}>
                      {l === 0 && <div className="font-sans text-[0.68rem] font-semibold">{certificates[i]}</div>}
                      <div className="whitespace-nowrap">{shortHex(h, 4, 4)}</div>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
        <p className="m-0 text-[0.82rem] text-muted">{t('merkle.legend')}</p>
        <p className="m-0 text-[0.9rem]"><strong>{t('merkle.root')}:</strong> <span className="mono">{root ? '0x' + root : '…'}</span></p>
      </div>

      <div className="card flex flex-col gap-2">
        <h3 className="m-0 text-[1.08rem] font-bold">{t('merkle.step2')}</h3>
        <label htmlFor="m-cert" className="flex flex-col gap-1">
          <span className="font-semibold">{t('merkle.pick')}</span>
          <select id="m-cert" className="field" value={index} onChange={(e) => { const i = Number(e.target.value); setIndex(i); setText(certificates[i]) }}>
            {certificates.map((c, i) => <option key={c} value={i}>{c}</option>)}
          </select>
        </label>
        <p className="m-0 text-[0.92rem]">{t('merkle.path', { n: proof.length })}</p>
        <ol className="list-decimal m-0 flex flex-col gap-1 pl-5 text-[0.85rem]">
          {proof.map((s, i) => <li key={i}><span className="mono">{shortHex('0x' + s.sibling, 12, 8)}</span> <span className="text-muted">({t(s.isLeft ? 'merkle.left' : 'merkle.right')})</span></li>)}
        </ol>
      </div>

      <div className="card flex flex-col gap-2">
        <h3 className="m-0 text-[1.08rem] font-bold">{t('merkle.step3')}</h3>
        <p className="m-0 text-[0.95rem]">{t('merkle.step3.text')}</p>
        <div className="flex flex-wrap items-end gap-2">
          <label htmlFor="m-text" className="flex min-w-[200px] flex-1 flex-col gap-1">
            <span className="font-semibold">{t('merkle.input')}</span>
            <input id="m-text" className="field mono !text-[1rem]" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} autoComplete="off" />
          </label>
          <button type="button" className="btn btn-secondary" onClick={tamper}>{t('merkle.tamper')}</button>
          <button type="button" className="btn btn-quiet" onClick={() => setText(certificates[index])}>{t('merkle.restore')}</button>
        </div>
        <div className={`flex items-center gap-2 rounded-xl border-2 p-3 font-bold ${ok ? 'border-teal bg-teal-soft text-teal-dark' : 'border-danger bg-danger-soft text-danger'}`} role="status">
          <Icon name={ok ? 'check' : 'x'} className="h-6 w-6" />
          {ok === null ? '…' : t(ok ? 'merkle.ok' : 'merkle.fail')}
        </div>
      </div>
      <Callout><p>{t('merkle.note')}</p></Callout>
    </div>
  )
}

const FLAG_KEY: Record<AuditFlag['type'], Key> = { total: 'audit.flag.total', duplicate: 'audit.flag.duplicate', vendor: 'audit.flag.vendor', insider: 'audit.flag.insider', timing: 'audit.flag.timing', fit: 'audit.flag.fit' }
const CHECKS: Key[] = ['audit.check.1', 'audit.check.2', 'audit.check.3', 'audit.check.4', 'audit.check.5']

function AuditPanel() {
  const { t, tl } = useT()
  const [setId, setSetId] = useState(evidenceSets[0].id)
  const [running, setRunning] = useState(false)
  const [result, setResult] = useState<AuditResult | null>(null)
  const set = evidenceSets.find((s) => s.id === setId)!
  const e = set.evidence

  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => { setResult(runAudit(e)); setRunning(false) }, 900)
    return () => clearTimeout(timer)
  }, [running, e])

  const levelCls = result?.level === 'high' ? 'border-danger bg-danger-soft' : result?.level === 'medium' ? 'border-amber-dark/60 bg-amber-soft' : 'border-teal bg-teal-soft'

  return (
    <div className="flex flex-col gap-3">
      <label htmlFor="a-set" className="flex flex-col gap-1">
        <span className="font-semibold">{t('audit.pick')}</span>
        <select id="a-set" className="field" value={setId} onChange={(ev) => { setSetId(ev.target.value); setResult(null) }}>
          {evidenceSets.map((s) => <option key={s.id} value={s.id}>{tl(s.label)}</option>)}
        </select>
      </label>
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="card flex flex-col gap-2 !p-0">
          <p className="tabnum m-0 px-4 pt-3 font-semibold">{t('audit.claim')}: {formatNumber(e.claimedAmount)} JPYC</p>
          <div className="scroll-x">
            <table className="w-full min-w-[420px] border-collapse text-left text-[0.84rem]">
              <thead><tr className="text-[0.76rem] text-muted">{(['audit.col.invoice', 'audit.col.vendor', 'audit.col.date', 'audit.col.amount'] as Key[]).map((k) => <th key={k} className="px-3 py-1.5 font-semibold last:text-right">{t(k)}</th>)}</tr></thead>
              <tbody>
                {e.receipts.map((r, i) => (
                  <tr key={i} className="border-t border-line">
                    <td className="mono px-3 py-1.5">{r.invoice}</td><td className="px-3 py-1.5">{r.vendor}</td><td className="tabnum whitespace-nowrap px-3 py-1.5">{r.date}</td><td className="tabnum px-3 py-1.5 text-right">{formatNumber(r.amount)}</td>
                  </tr>
                ))}
                {e.payouts.map((p, i) => (
                  <tr key={'p' + i} className="border-t border-line bg-paper">
                    <td className="px-3 py-1.5">{t('audit.payout')}</td><td className="mono px-3 py-1.5">{p.wallet}</td><td className="px-3 py-1.5">{p.staffLinked ? t('audit.staffLinked') : ''}</td><td className="tabnum px-3 py-1.5 text-right">{formatNumber(p.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 pb-4">
            <button type="button" className="btn btn-primary w-full" disabled={running} onClick={() => { setResult(null); setRunning(true) }}><Icon name="cpu" />{t(running ? 'audit.running' : 'audit.run')}</button>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2" aria-live="polite">
          {!result && (
            <div className="card flex flex-col gap-1.5">
              <p className="m-0 font-bold text-navy">{t('audit.checks.title')}</p>
              <ul className="list-disc m-0 flex flex-col gap-1 pl-5 text-[0.92rem]">{CHECKS.map((c) => <li key={c}>{t(c)}</li>)}</ul>
            </div>
          )}
          {result && (
            <div className={`pop flex flex-col gap-2 rounded-2xl border-2 p-4 ${levelCls}`}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-bold text-navy">{t('audit.score')}</span>
                <span className="tabnum text-[1.9rem] font-bold leading-none text-navy">{result.riskScore}<span className="text-[1rem]"> / 100</span></span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-white"><div className={`h-full ${result.level === 'high' ? 'bg-danger' : result.level === 'medium' ? 'bg-amber' : 'bg-teal'}`} style={{ width: `${Math.max(3, result.riskScore)}%` }} /></div>
              <p className="m-0 font-bold">{t('audit.level')}: {t(result.level === 'high' ? 'audit.level.high' : result.level === 'medium' ? 'audit.level.medium' : 'audit.level.low')}</p>
              {result.flags.length ? (
                <ul className="list-disc m-0 flex flex-col gap-1 pl-5 text-[0.95rem]">
                  {result.flags.map((f, i) => <li key={i}>{t(FLAG_KEY[f.type], { x: f.type === 'total' || f.type === 'fit' ? formatNumber(Number(f.detail)) : f.detail, y: formatNumber(e.claimedAmount) })}</li>)}
                </ul>
              ) : <p className="m-0">{t('audit.noFlags')}</p>}
              <p className="m-0"><strong>{t('audit.recommendation')}:</strong> {t(result.recommendation === 'hold' ? 'audit.rec.hold' : 'audit.rec.proceed')}</p>
              <p className="m-0 text-[0.82rem] text-muted">{t('audit.total', { x: formatNumber(result.total) })}</p>
            </div>
          )}
          <p className="m-0 text-[0.85rem] text-muted">{t('audit.label')}</p>
        </div>
      </div>
    </div>
  )
}

export default function Verify() {
  const { t } = useT()
  return (
    <>
      <PageHeader eyebrow={t('verify.eyebrow')} title={t('verify.title')} lead={t('verify.lead')} demo />
      <Section title={t('merkle.title')} lead={t('merkle.lead')}><MerkleDemo /></Section>
      <Section title={t('audit.title')} lead={t('audit.lead')} demo><AuditPanel /></Section>
    </>
  )
}
