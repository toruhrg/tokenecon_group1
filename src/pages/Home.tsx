import { Link } from 'react-router'
import { Icon, StatCard } from '../components/ui.tsx'
import { useT } from '../i18n/useT.ts'
import type { Key } from '../i18n/I18nProvider.tsx'

const STRIP: { icon: string; t: Key; d: Key }[] = [
  { icon: 'lock', t: 'home.strip.1.t', d: 'home.strip.1.d' },
  { icon: 'cpu', t: 'home.strip.2.t', d: 'home.strip.2.d' },
  { icon: 'key', t: 'home.strip.3.t', d: 'home.strip.3.d' },
  { icon: 'shield', t: 'home.strip.4.t', d: 'home.strip.4.d' },
]

export default function Home() {
  const { t } = useT()
  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-3xl bg-navy px-5 py-8 text-white sm:px-9 sm:py-11">
        <p className="m-0 mb-2 text-[0.85rem] font-semibold uppercase tracking-wide text-[#9fd6d2]">{t('home.eyebrow')}</p>
        <h1 className="m-0 max-w-[18ch] text-[2.1rem] font-bold text-white sm:text-[2.9rem]">
          {t('home.title.a')}
          <span className="text-amber">{t('home.title.b')}</span>
          {t('home.title.c')}
        </h1>
        <p className="mb-0 mt-4 max-w-[60ch] text-[1.08rem] text-[#dbe6f0]">{t('home.sub')}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/problem" className="btn bg-white text-navy hover:bg-sky-soft">{t('home.ctaProblem')}</Link>
          <Link to="/donate/hidamari" className="btn bg-amber text-navy hover:bg-[#f3b85c]">{t('home.ctaDonate')} <Icon name="arrow" /></Link>
        </div>
      </section>

      <section aria-label={t('home.statsLabel')} className="grid gap-3 sm:grid-cols-3">
        <StatCard value={t('home.stat1.value')} label={t('home.stat1.label')} sourceId="jcast2011" />
        <StatCard value={t('home.stat2.value')} label={t('home.stat2.label')} sourceId="gj2025corr" />
        <StatCard value={t('home.stat3.value')} label={t('home.stat3.label')} sourceId="ishikawa" />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="m-0 text-[1.3rem] font-bold">{t('home.strip.title')}</h2>
        <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {STRIP.map((s, i) => (
            <li key={s.t} className="card flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-soft text-teal-dark"><Icon name={s.icon} className="h-6 w-6" /></span>
                <span className="tabnum text-[0.85rem] font-bold text-muted">{i + 1} / 4</span>
              </div>
              <h3 className="m-0 text-[1.05rem] font-bold">{t(s.t)}</h3>
              <p className="m-0 text-[0.93rem] text-muted">{t(s.d)}</p>
            </li>
          ))}
        </ol>
        <div><Link to="/how-it-works" className="inline-flex min-h-[44px] items-center gap-1 font-semibold">{t('home.strip.more')} <Icon name="arrow" className="h-4 w-4" /></Link></div>
      </section>
    </div>
  )
}
