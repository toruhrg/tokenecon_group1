import { PageHeader, Section, SourceNote } from '../components/ui.tsx'
import { risks, roadmap } from '../data/content.ts'
import { useT } from '../i18n/useT.ts'
import type { Key } from '../i18n/I18nProvider.tsx'

export default function Roadmap() {
  const { t, tl } = useT()
  return (
    <>
      <PageHeader eyebrow={t('roadmap.eyebrow')} title={t('roadmap.title')} lead={t('roadmap.lead')} />

      <Section title={t('roadmap.timeline.title')}>
        <ol className="m-0 flex list-none flex-col p-0">
          {roadmap.map((r, i) => (
            <li key={i} className="relative flex gap-3 pb-4 last:pb-0">
              {i < roadmap.length - 1 && <span className="absolute left-[9px] top-6 h-full w-0.5 bg-line" aria-hidden="true" />}
              <span className={`z-10 mt-1.5 h-5 w-5 shrink-0 rounded-full border-4 ${r.now ? 'border-amber bg-white' : 'border-teal bg-white'}`} aria-hidden="true" />
              <div className={`card flex-1 !py-3 ${r.now ? 'border-2 !border-amber' : ''}`}>
                <p className="m-0 flex flex-wrap items-center gap-2 font-bold text-navy">
                  <span className="tabnum">{tl(r.when)}</span>
                  {r.now && <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[0.76rem] text-amber-dark">{t('roadmap.now')}</span>}
                </p>
                <p className="m-0">{tl(r.what)}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={t('roadmap.risks.title')} lead={t('roadmap.risks.lead')}>
        <ul className="m-0 grid list-none gap-3 p-0 md:grid-cols-2">
          {risks.map((r, i) => (
            <li key={i} className="card flex flex-col gap-1.5">
              <h3 className="m-0 text-[1.02rem] font-bold">{tl(r.risk)}</h3>
              <p className="m-0 text-[0.95rem]"><span className="font-semibold text-teal-dark">{t('roadmap.response')}:</span> {tl(r.response)}</p>
              {r.sourceId && <SourceNote id={r.sourceId} />}
              <p className="m-0 mt-auto text-[0.82rem] text-muted">{t('roadmap.owner')}: {t(r.ownerKey as Key)}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
