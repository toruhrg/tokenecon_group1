import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { brand } from '../config/brand.ts'
import { useT } from '../i18n/useT.ts'
import type { Key } from '../i18n/I18nProvider.tsx'
import { useDemo } from '../state/DemoStore.tsx'
import { DemoPill, Icon } from './ui.tsx'

const MAIN: { to: string; key: Key }[] = [
  { to: '/problem', key: 'nav.problem' },
  { to: '/how-it-works', key: 'nav.how' },
  { to: '/campaigns', key: 'nav.campaigns' },
  { to: '/token', key: 'nav.token' },
  { to: '/governance', key: 'nav.governance' },
]
const MORE: { to: string; key: Key }[] = [
  { to: '/compare', key: 'nav.compare' },
  { to: '/verify', key: 'nav.verify' },
  { to: '/npo', key: 'nav.npo' },
  { to: '/roadmap', key: 'nav.roadmap' },
  { to: '/about', key: 'nav.about' },
]

// Presentation order: Home, Problem, Compare, How it works, Campaign detail, Donate, Verify, Token, Governance, Roadmap.
function nextStop(path: string): { to: string; key: Key } | null {
  if (path === '/') return { to: '/problem', key: 'nav.problem' }
  if (path === '/problem') return { to: '/compare', key: 'nav.compare' }
  if (path === '/compare') return { to: '/how-it-works', key: 'nav.how' }
  if (path === '/how-it-works' || path === '/campaigns') return { to: '/campaigns/hidamari', key: 'nav.campaignDetail' }
  if (path.startsWith('/campaigns/')) return { to: '/donate/' + path.split('/')[2], key: 'nav.donate' }
  if (path.startsWith('/donate/')) return { to: '/verify', key: 'nav.verify' }
  if (path === '/verify') return { to: '/token', key: 'nav.token' }
  if (path === '/token') return { to: '/governance', key: 'nav.governance' }
  if (path === '/governance' || path === '/npo') return { to: '/roadmap', key: 'nav.roadmap' }
  if (path === '/roadmap') return { to: '/about', key: 'nav.about' }
  return null
}

function LangToggle() {
  const { lang, setLang, t } = useT()
  return (
    <div className="inline-flex shrink-0 overflow-hidden rounded-xl border-2 border-navy" role="group" aria-label={t('common.language')}>
      {(['en', 'ja'] as const).map((l) => (
        <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l} className={`min-h-[44px] min-w-[48px] cursor-pointer whitespace-nowrap px-2.5 text-[0.88rem] font-bold ${lang === l ? 'bg-navy text-white' : 'bg-white text-navy'}`}>
          {l === 'en' ? 'EN' : '日本語'}
        </button>
      ))}
    </div>
  )
}

export default function Layout() {
  const { t, lang } = useT()
  const { dispatch } = useDemo()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [more, setMore] = useState(false)
  const [resetDone, setResetDone] = useState(false)
  const next = nextStop(pathname)

  useEffect(() => {
    setOpen(false)
    setMore(false)
    window.scrollTo(0, 0)
  }, [pathname])

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `flex min-h-[44px] items-center rounded-lg px-3 text-[0.95rem] font-semibold no-underline ${isActive ? 'bg-navy text-white' : 'text-navy hover:bg-sky-soft'}`

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3">{t('common.skip')}</a>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1080px] items-center gap-2 px-4 py-2">
          <Link to="/" className="mr-auto flex min-h-[44px] items-center gap-2 no-underline" aria-label={t('nav.home')}>
            <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="#16324f" />
              <path d="M9 16a5 5 0 0 1 9-3l-4 6a5 5 0 1 0 9-3" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span className="flex flex-col leading-none">
              <span className="text-[1.15rem] font-bold text-navy">{lang === 'ja' ? brand.nameJa : brand.name}</span>
              <span className="text-[0.7rem] text-muted">{lang === 'ja' ? brand.name : brand.nameJa}</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label={t('nav.main')}>
            {MAIN.map((l) => <NavLink key={l.to} to={l.to} className={linkCls}>{t(l.key)}</NavLink>)}
            <div className="relative">
              <button type="button" onClick={() => setMore(!more)} aria-expanded={more} className="flex min-h-[44px] cursor-pointer items-center gap-1 rounded-lg px-3 text-[0.95rem] font-semibold text-navy hover:bg-sky-soft">
                {t('nav.more')} <span aria-hidden="true">▾</span>
              </button>
              {more && (
                <div className="absolute right-0 top-full mt-1 flex w-56 flex-col rounded-xl border border-line bg-white p-1.5 shadow-lg">
                  {MORE.map((l) => <NavLink key={l.to} to={l.to} className={linkCls}>{t(l.key)}</NavLink>)}
                </div>
              )}
            </div>
          </nav>
          <span className="hidden sm:block"><DemoPill /></span>
          <LangToggle />
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t('nav.menu')} className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-xl border-2 border-navy text-navy lg:hidden">
            <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
          </button>
        </div>
        {open && (
          <nav className="border-t border-line bg-white px-4 py-2 lg:hidden" aria-label={t('nav.main')}>
            <div className="mx-auto grid max-w-[1080px] grid-cols-2 gap-1">
              <NavLink to="/" end className={linkCls}>{t('nav.home')}</NavLink>
              {[...MAIN, ...MORE].map((l) => <NavLink key={l.to} to={l.to} className={linkCls}>{t(l.key)}</NavLink>)}
            </div>
          </nav>
        )}
      </header>

      <main id="main" className="mx-auto w-full max-w-[1080px] flex-1 px-4 py-6 sm:py-8">
        <Outlet />
        {next && (
          <div className="mt-4 flex justify-end border-t border-line pt-5">
            <Link to={next.to} className="btn btn-primary">
              {t('common.next')}: {t(next.key)} <Icon name="arrow" />
            </Link>
          </div>
        )}
      </main>

      <footer className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-[1080px] flex-col gap-3 px-4 py-6 text-[0.88rem] text-muted">
          <p className="m-0 max-w-[75ch]">{t('footer.disclaimer')}</p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="btn btn-quiet"
              onClick={() => {
                dispatch({ type: 'resetDemo' })
                setResetDone(true)
                setTimeout(() => setResetDone(false), 2500)
              }}
            >
              {t('common.resetDemo')}
            </button>
            <span role="status" className="font-semibold text-teal-dark">{resetDone ? t('common.resetDone') : ''}</span>
            <Link to="/about" className="ml-auto inline-flex min-h-[44px] items-center">{t('footer.sources')}</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
