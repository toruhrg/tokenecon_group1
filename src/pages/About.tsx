import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { QRCodeSVG } from 'qrcode.react'
import { Icon, PageHeader, Section } from '../components/ui.tsx'
import { brand } from '../config/brand.ts'
import { glossary } from '../data/content.ts'
import { sources } from '../data/sources.ts'
import { useT } from '../i18n/useT.ts'
import type { Key } from '../i18n/I18nProvider.tsx'

export default function About() {
  const { t, tl } = useT()
  const { hash } = useLocation()
  const [full, setFull] = useState(hash === '#qr')
  useEffect(() => {
    if (hash === '#qr') setFull(true)
  }, [hash])
  useEffect(() => {
    if (!full) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setFull(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [full])

  return (
    <>
      <PageHeader eyebrow={t('about.eyebrow')} title={t('about.title')} lead={t('about.lead')} />

      <Section title={t('about.qr.title')} lead={t('about.qr.lead')} id="qr">
        <div className="card flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-6">
          <div className="rounded-2xl border border-line bg-white p-3"><QRCodeSVG value={brand.siteUrl} size={200} level="M" fgColor="#16324f" title={t('about.qr.title')} /></div>
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <a href={brand.siteUrl} target="_blank" rel="noreferrer" className="mono break-all !text-[0.9rem]">{brand.siteUrl}</a>
            <button type="button" className="btn btn-primary" onClick={() => setFull(true)}>{t('about.qr.full')}</button>
            <p className="m-0 text-[0.85rem] text-muted">{t('about.qr.note')}</p>
          </div>
        </div>
      </Section>

      <Section title={t('about.team.title')} lead={t('about.team.lead')}>
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {brand.team.map((m) => (
            <li key={m.name} className="card flex items-center gap-3 !py-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-soft text-sky"><Icon name="users" /></span>
              <span className="flex flex-col"><span className="font-bold text-navy">{m.name}</span><span className="text-[0.88rem] text-muted">{t(m.roleKey as Key)}</span></span>
            </li>
          ))}
        </ul>
        <div className="card !py-3">
          <p className="m-0 font-bold text-navy">{t('about.course.title')}</p>
          <p className="m-0">{t('about.course.text')}</p>
          <p className="m-0 mt-1"><a href={brand.repoUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center gap-1">{t('about.repo')} <Icon name="external" className="h-4 w-4" /></a></p>
        </div>
      </Section>

      <Section title={t('about.glossary.title')}>
        <dl className="card m-0 grid gap-x-6 gap-y-2.5 md:grid-cols-2">
          {glossary.map((g, i) => (
            <div key={i} className="flex flex-col">
              <dt className="font-bold text-navy">{tl(g.term)}</dt>
              <dd className="m-0 text-[0.95rem]">{tl(g.def)}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title={t('about.sources.title')} lead={t('about.sources.lead')}>
        <ol className="list-decimal card m-0 flex flex-col gap-1.5 !pl-9 text-[0.92rem]">
          {sources.map((s) => (
            <li key={s.id}><a href={s.url} target="_blank" rel="noreferrer" className="inline-flex min-h-[32px] items-center gap-1 break-all">{s.label} <Icon name="external" className="h-3.5 w-3.5" /></a></li>
          ))}
        </ol>
      </Section>

      {full && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-white p-6" role="dialog" aria-modal="true" aria-label={t('about.qr.title')}>
          <p className="m-0 text-center text-[1.6rem] font-bold text-navy">{t('about.qr.scan')}</p>
          <QRCodeSVG value={brand.siteUrl} size={1000} level="M" fgColor="#16324f" style={{ width: 'min(78vw, 62vh)', height: 'auto' }} title={t('about.qr.title')} />
          <p className="mono m-0 break-all text-center !text-[1rem]">{brand.siteUrl}</p>
          <button type="button" className="btn btn-secondary" onClick={() => setFull(false)}><Icon name="close" />{t('about.qr.close')}</button>
        </div>
      )}
    </>
  )
}
