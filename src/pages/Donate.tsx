import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { Addr, Callout, Hash, Icon, PageHeader } from '../components/ui.tsx'
import { randomWallet } from '../lib/hash.ts'
import { formatYen } from '../lib/format.ts'
import { useT } from '../i18n/useT.ts'
import { useDemo, type Donation } from '../state/DemoStore.tsx'

const AMOUNTS = [1000, 5000, 10000]

export default function Donate() {
  const { id } = useParams()
  const { t, tl, lang } = useT()
  const { campaign, npo, dispatch } = useDemo()
  const c = campaign(id)
  const [amount, setAmount] = useState(5000)
  const [custom, setCustom] = useState('')
  const [method, setMethod] = useState<'yen' | 'jpyc'>('yen')
  const [wallet, setWallet] = useState('')
  const [stage, setStage] = useState(0) // 0 form, 1 yen to JPYC, 2 JPYC to escrow, 3 receipt
  const [receipt, setReceipt] = useState<Donation | null>(null)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  if (!c) return <Navigate to="/campaigns" replace />
  const n = npo(c.npoId)!
  const value = custom ? Number(custom) : amount
  const valid = Number.isFinite(value) && value >= 100 && value <= 1_000_000
  const escrow = c.escrow

  function confirm() {
    const donation: Donation = { campaignId: c!.id, amount: Math.round(value), wallet, method, time: new Date().toISOString() }
    setStage(method === 'yen' ? 1 : 2)
    if (method === 'yen') timers.current.push(window.setTimeout(() => setStage(2), 1300))
    timers.current.push(
      window.setTimeout(() => {
        dispatch({ type: 'donate', donation })
        setReceipt(donation)
        setStage(3)
      }, method === 'yen' ? 2600 : 1300),
    )
  }

  if (stage === 3 && receipt) {
    const tx = { campaignId: c.id, kind: 'donate', from: receipt.wallet, to: escrow, amount: receipt.amount, asset: 'JPYC', time: receipt.time }
    return (
      <>
        <PageHeader title={t('donate.done.title')} demo />
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="card flex flex-col gap-3">
            <p className="m-0 flex items-center gap-2 text-[1.1rem] font-bold text-teal-dark"><Icon name="check" className="h-6 w-6" />{t('donate.done.inEscrow', { amount: formatYen(receipt.amount, lang) })}</p>
            <p className="m-0">{t('donate.done.text')}</p>
            <dl className="m-0 flex flex-col gap-2 text-[0.92rem]">
              <div><dt className="text-[0.78rem] font-semibold text-muted">{t('tx.hash')}</dt><dd className="m-0"><Hash text={JSON.stringify(tx)} full /></dd></div>
              <div><dt className="text-[0.78rem] font-semibold text-muted">{t('donate.done.escrow')}</dt><dd className="mono m-0">{escrow}</dd></div>
            </dl>
            <Link to={`/campaigns/${c.id}`} className="btn btn-primary self-start">{t('donate.done.track')} <Icon name="arrow" /></Link>
          </div>
          <div className="pop card flex flex-col items-center gap-2 border-2 !border-teal text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-soft text-teal-dark"><Icon name="heart" className="h-10 w-10" /></span>
            <p className="m-0 text-[1.1rem] font-bold text-navy">{t('donate.badge.title')}</p>
            <p className="m-0 text-[0.92rem]">{tl(c.title)}</p>
            <p className="tabnum m-0 font-bold">{formatYen(receipt.amount, lang)}</p>
            <p className="m-0 flex items-center gap-1 text-[0.85rem] text-muted"><Icon name="lock" className="h-4 w-4" />{t('donate.badge.note')}</p>
          </div>
        </div>
      </>
    )
  }

  const busy = stage === 1 || stage === 2
  return (
    <>
      <p className="m-0 mb-2"><Link to={`/campaigns/${c.id}`} className="inline-flex min-h-[44px] items-center">← {tl(c.title)}</Link></p>
      <PageHeader title={t('donate.title')} lead={t('donate.lead', { npo: tl(n.name) })} demo />

      <div className="flex max-w-[640px] flex-col gap-4">
        <fieldset className="card m-0 flex flex-col gap-3" disabled={busy}>
          <legend className="sr-only">{t('donate.step1')}</legend>
          <h2 className="m-0 text-[1.1rem] font-bold">1. {t('donate.step1')}</h2>
          <div className="grid grid-cols-3 gap-2">
            {AMOUNTS.map((a) => (
              <button key={a} type="button" className="btn btn-secondary tabnum !px-1 text-[1.05rem]" aria-pressed={!custom && amount === a} onClick={() => { setAmount(a); setCustom('') }}>{formatYen(a, lang)}</button>
            ))}
          </div>
          <label htmlFor="d-custom" className="flex flex-col gap-1">
            <span className="font-semibold">{t('donate.custom')}</span>
            <input id="d-custom" className="field tabnum" type="number" inputMode="numeric" min={100} max={1000000} step={100} placeholder="3000" value={custom} onChange={(e) => setCustom(e.target.value)} />
          </label>
          {custom && !valid && <p className="m-0 font-semibold text-danger" role="alert">{t('donate.customError')}</p>}
        </fieldset>

        <fieldset className="card m-0 flex flex-col gap-3" disabled={busy}>
          <legend className="sr-only">{t('donate.step2')}</legend>
          <h2 className="m-0 text-[1.1rem] font-bold">2. {t('donate.step2')}</h2>
          {(['yen', 'jpyc'] as const).map((m) => (
            <label key={m} htmlFor={`d-m-${m}`} className={`flex min-h-[52px] cursor-pointer items-center gap-3 rounded-xl border-2 px-3 py-2 ${method === m ? 'border-teal bg-teal-soft' : 'border-line'}`}>
              <input id={`d-m-${m}`} type="radio" name="method" className="h-5 w-5 accent-teal" checked={method === m} onChange={() => setMethod(m)} />
              <span className="flex flex-col"><span className="font-semibold">{t(m === 'yen' ? 'donate.method.yen' : 'donate.method.jpyc')}</span><span className="text-[0.85rem] text-muted">{t(m === 'yen' ? 'donate.method.yen.note' : 'donate.method.jpyc.note')}</span></span>
            </label>
          ))}
        </fieldset>

        <div className="card flex flex-col gap-3">
          <h2 className="m-0 text-[1.1rem] font-bold">3. {t(method === 'yen' ? 'donate.step3.yen' : 'donate.step3')}</h2>
          {wallet ? (
            <p className="m-0 flex flex-wrap items-center gap-2"><Icon name="check" className="h-5 w-5 text-teal-dark" /><span>{t('donate.wallet.connected')}</span><Addr value={wallet} /></p>
          ) : (
            <button type="button" className="btn btn-secondary self-start" disabled={busy} onClick={() => randomWallet().then(setWallet)}>{t(method === 'yen' ? 'donate.wallet.create' : 'donate.wallet.connect')}</button>
          )}
          <p className="m-0 text-[0.85rem] text-muted">{t('donate.wallet.note')}</p>
        </div>

        <div className="card flex flex-col gap-3">
          <h2 className="m-0 text-[1.1rem] font-bold">4. {t('donate.step4')}</h2>
          <p className="tabnum m-0">{t('donate.summary', { amount: valid ? formatYen(Math.round(value), lang) : '?', npo: tl(n.name) })}</p>
          <div className="flex flex-col gap-2" aria-live="polite">
            <div className="flex items-center justify-between gap-1 text-center text-[0.82rem] font-semibold">
              {[
                { icon: 'yen', label: t('donate.anim.yen'), on: stage >= 1 || method === 'jpyc' },
                { icon: 'yen', label: 'JPYC', on: stage >= 2 },
                { icon: 'lock', label: t('donate.anim.escrow'), on: stage >= 3 },
              ].map((s, i) => (
                <div key={i} className="contents">
                  {i > 0 && (
                    <div className="relative h-1.5 flex-1 rounded-full bg-lock-soft">
                      {stage === i && <span className="travel absolute -top-[9px] h-6 w-6 rounded-full bg-amber" />}
                      {stage > i && <span className="absolute inset-0 rounded-full bg-teal" />}
                    </div>
                  )}
                  <div className={`flex w-[76px] flex-col items-center gap-1 ${method === 'jpyc' && i === 0 ? 'opacity-40' : ''}`}>
                    <span className={`flex h-11 w-11 items-center justify-center rounded-full ${s.on || stage === i + 1 ? 'bg-teal text-white' : 'bg-lock-soft text-lock'}`}><Icon name={s.icon} /></span>
                    <span>{s.label}</span>
                  </div>
                </div>
              ))}
            </div>
            {busy && <p className="m-0 font-semibold text-sky" role="status">{t(stage === 1 ? 'donate.anim.converting' : 'donate.anim.sending')}</p>}
          </div>
          <button type="button" className="btn btn-primary" disabled={!valid || !wallet || busy} onClick={confirm}>{t('donate.confirm')}</button>
          {!wallet && <p className="m-0 text-[0.85rem] text-muted">{t('donate.needWallet')}</p>}
        </div>

        <Callout><p>{t('donate.why')}</p></Callout>
      </div>
    </>
  )
}
