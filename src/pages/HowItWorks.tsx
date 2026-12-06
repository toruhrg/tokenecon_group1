import { Icon, PageHeader, Section } from '../components/ui.tsx'
import { architecture, contractInterfaces, flowSteps, type Actor } from '../data/content.ts'
import { useT } from '../i18n/useT.ts'
import type { Key } from '../i18n/I18nProvider.tsx'

const ACTOR: Record<Actor, Key> = { donor: 'actor.donor', npo: 'actor.npo', ai: 'actor.ai', validator: 'actor.validator', city: 'actor.city', contract: 'actor.contract' }

export default function HowItWorks() {
  const { t, tl } = useT()
  return (
    <>
      <PageHeader eyebrow={t('how.eyebrow')} title={t('how.title')} lead={t('how.lead')} />

      <Section title={t('how.flow.title')}>
        <ol className="m-0 flex list-none flex-col p-0">
          {flowSteps.map((s, i) => (
            <li key={i} className="relative flex gap-3 pb-4 last:pb-0">
              {i < flowSteps.length - 1 && <span className="absolute left-[21px] top-[44px] h-[calc(100%-44px)] w-0.5 bg-teal/40" aria-hidden="true" />}
              <span className="z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-white"><Icon name={s.icon} className="h-5 w-5" /></span>
              <div className="card flex min-w-0 flex-1 flex-col gap-1.5 !py-3">
                <h3 className="m-0 text-[1.08rem] font-bold"><span className="tabnum text-teal-dark">{i + 1}.</span> {tl(s.title)}</h3>
                <p className="m-0 text-[0.95rem]">{tl(s.text)}</p>
                <p className="m-0 flex flex-wrap items-center gap-1.5 text-[0.82rem]">
                  <span className="font-semibold text-muted">{t('how.who')}:</span>
                  {s.actors.map((a) => <span key={a} className="rounded-full bg-sky-soft px-2 py-0.5 font-semibold text-sky">{t(ACTOR[a])}</span>)}
                </p>
                <p className="m-0 text-[0.82rem]"><span className="font-semibold text-muted">{t('how.calls')}:</span> <code className="mono text-navy">{s.fn}</code></p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={t('arch.title')} lead={t('arch.lead')}>
        <div className="card flex flex-col !p-0">
          {architecture.map((a, i) => (
            <div key={i} className="flex flex-col gap-0.5 border-b border-line px-4 py-3 last:border-b-0 sm:flex-row sm:gap-4">
              <span className="font-bold text-navy sm:w-48 sm:shrink-0">{tl(a.layer)}</span>
              <span className="text-[0.95rem]">{tl(a.detail)}</span>
            </div>
          ))}
        </div>
        <details className="card">
          <summary className="flex min-h-[44px] cursor-pointer items-center font-bold text-navy">{t('how.interfaces')}</summary>
          <p className="text-[0.9rem] text-muted">{t('how.interfaces.note')}</p>
          <pre className="scroll-x m-0 rounded-xl bg-navy p-3 text-[0.78rem] leading-relaxed text-[#dbe6f0]"><code>{contractInterfaces}</code></pre>
        </details>
      </Section>
    </>
  )
}
