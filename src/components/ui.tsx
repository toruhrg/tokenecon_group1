import { useEffect, useState, type ReactNode } from 'react'
import { sourceById } from '../data/sources.ts'
import type { TrancheStatus } from '../data/types.ts'
import { sha256Hex, shortHex } from '../lib/hash.ts'
import { useT } from '../i18n/useT.ts'
import type { Key } from '../i18n/I18nProvider.tsx'

const ICONS: Record<string, string> = {
  shield: 'M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.500-7-5.500-7-10V6l7-3z',
  lock: 'M6 11h12v9H6z M8.500 11V8a3.500 3.500 0 0 1 7 0v3',
  unlock: 'M6 11h12v9H6z M8.500 11V8a3.500 3.500 0 0 1 6.800-1.200',
  check: 'M5 12.500l4.500 4.500L19 7.500',
  flag: 'M6 21V4 M6 4h11l-2 4 2 4H6',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2',
  cpu: 'M8 8h8v8H8z M4 10h4 M4 14h4 M16 10h4 M16 14h4 M10 4v4 M14 4v4 M10 16v4 M14 16v4',
  users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M3 20c0-3.300 2.700-6 6-6s6 2.700 6 6 M16 5.200a3 3 0 0 1 0 5.600 M17.500 14.300c2 .800 3.500 2.900 3.500 5.700',
  key: 'M8 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M11 12l8-8 M16 7l3 3 M13.500 9.500l2 2',
  doc: 'M7 3h7l4 4v14H7z M14 3v4h4 M10 12h5 M10 16h5',
  heart: 'M12 20s-7-4.400-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.600-7 10-7 10z',
  building: 'M4 21V8l8-5 8 5v13 M9 21v-6h6v6 M3 21h18',
  external: 'M14 5h5v5 M19 5l-8 8 M11 7H6v11h11v-5',
  menu: 'M4 7h16 M4 12h16 M4 17h16',
  close: 'M6 6l12 12 M18 6L6 18',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
  yen: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M9 8l3 4.500L15 8 M12 12.500V17 M9.500 13h5 M9.500 15.500h5',
  alert: 'M12 4l9 16H3z M12 10v4 M12 17v.500',
  x: 'M7 7l10 10 M17 7L7 17',
}

export function Icon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name] ?? ICONS.check} />
    </svg>
  )
}

export function DemoPill({ className = '' }: { className?: string }) {
  const { t } = useT()
  return <span className={`inline-flex items-center rounded-full border border-amber-dark/40 bg-amber-soft px-2.5 py-0.5 text-[0.76rem] font-semibold text-amber-dark ${className}`}>{t('common.demoData')}</span>
}

export function SourceNote({ id }: { id: string }) {
  const { t } = useT()
  const s = sourceById[id]
  if (!s) return null
  return (
    <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex min-h-[32px] items-center gap-1 text-[0.8rem] text-muted underline decoration-line underline-offset-2 hover:text-navy">
      <span>{t('common.source')}: {s.label}</span>
      <Icon name="external" className="h-3.5 w-3.5" />
    </a>
  )
}

export function StatCard({ value, label, sourceId }: { value: string; label: string; sourceId: string }) {
  return (
    <div className="card flex flex-col gap-1">
      <div className="tabnum text-[2rem] font-bold leading-tight text-navy">{value}</div>
      <p className="m-0 text-[0.95rem]">{label}</p>
      <div className="mt-auto pt-1"><SourceNote id={sourceId} /></div>
    </div>
  )
}

export function BadgeShields({ level, compact = false }: { level: number; compact?: boolean }) {
  const { t } = useT()
  return (
    <span className="inline-flex items-center gap-1.5" title={t('common.trustBadge')}>
      <span className="inline-flex" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => (
          <svg key={i} viewBox="0 0 24 24" className="h-[18px] w-[18px]">
            <path d="M12 3l7 3v5c0 4.500-3 8.500-7 10-4-1.500-7-5.500-7-10V6l7-3z" fill={i <= level ? '#1f8a84' : '#fff'} stroke={i <= level ? '#136560' : '#9aa7b4'} strokeWidth="1.800" />
          </svg>
        ))}
      </span>
      <span className="text-[0.85rem] font-semibold text-teal-dark">{compact ? `Lv ${level}` : t('common.badgeLevel', { n: level })}</span>
    </span>
  )
}

const STATUS: Record<TrancheStatus, { icon: string; cls: string; key: Key }> = {
  released: { icon: 'check', cls: 'bg-teal-soft text-teal-dark border-teal/40', key: 'status.released' },
  review: { icon: 'clock', cls: 'bg-sky-soft text-sky border-sky/40', key: 'status.review' },
  flagged: { icon: 'flag', cls: 'bg-amber-soft text-amber-dark border-amber-dark/40', key: 'status.flagged' },
  locked: { icon: 'lock', cls: 'bg-lock-soft text-lock border-lock/30', key: 'status.locked' },
}

export function StatusChip({ status }: { status: TrancheStatus }) {
  const { t } = useT()
  const s = STATUS[status]
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[0.8rem] font-semibold ${s.cls}`}>
      <Icon name={s.icon} className="h-3.5 w-3.5" />
      {t(s.key)}
    </span>
  )
}

export function Progress({ value, max, label }: { value: number; max: number; label: string }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-lock-soft" role="progressbar" aria-label={label} aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-teal transition-[width] duration-500" style={{ width: `${pct}%` }} />
    </div>
  )
}

/** Real SHA-256 of the given text, computed with the Web Crypto API. */
export function useSha(text: string | undefined): string {
  const [hash, setHash] = useState('')
  useEffect(() => {
    let alive = true
    if (!text) {
      setHash('')
      return
    }
    sha256Hex(text).then((h) => alive && setHash(h)).catch(() => alive && setHash(''))
    return () => {
      alive = false
    }
  }, [text])
  return hash
}

export function Hash({ text, full = false }: { text: string | undefined; full?: boolean }) {
  const hash = useSha(text)
  if (!hash) return <span className="mono text-muted">…</span>
  return <span className={`mono ${full ? '' : 'whitespace-nowrap'}`} title={'0x' + hash}>{full ? '0x' + hash : shortHex('0x' + hash, 10, 6)}</span>
}

export function Addr({ value }: { value: string }) {
  return <span className="mono whitespace-nowrap" title={value}>{shortHex(value)}</span>
}

export function PageHeader({ title, lead, demo = false, eyebrow }: { title: string; lead?: string; demo?: boolean; eyebrow?: string }) {
  return (
    <header className="mb-6 flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        {eyebrow && <span className="text-[0.82rem] font-semibold uppercase tracking-wide text-teal-dark">{eyebrow}</span>}
        {demo && <DemoPill />}
      </div>
      <h1 className="m-0 text-[1.75rem] font-bold sm:text-[2.1rem]">{title}</h1>
      {lead && <p className="m-0 max-w-[65ch] text-[1.05rem] text-muted">{lead}</p>}
    </header>
  )
}

export function Section({ title, lead, children, id, demo = false }: { title: string; lead?: string; children: ReactNode; id?: string; demo?: boolean }) {
  return (
    <section id={id} className="mb-9 flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="m-0 text-[1.3rem] font-bold">{title}</h2>
        {demo && <DemoPill />}
      </div>
      {lead && <p className="m-0 max-w-[65ch] text-muted">{lead}</p>}
      {children}
    </section>
  )
}

export function Callout({ title, children, tone = 'teal' }: { title?: string; children: ReactNode; tone?: 'teal' | 'amber' | 'navy' }) {
  const cls = tone === 'amber' ? 'border-amber-dark/40 bg-amber-soft' : tone === 'navy' ? 'border-navy bg-navy text-white' : 'border-teal/40 bg-teal-soft'
  return (
    <div className={`rounded-2xl border p-4 ${cls}`}>
      {title && <p className={`m-0 mb-1 font-bold ${tone === 'navy' ? 'text-white' : 'text-navy'}`}>{title}</p>}
      <div className="flex flex-col gap-2 [&_p]:m-0">{children}</div>
    </div>
  )
}

export function Stat({ label, value, sub }: { label: string; value: ReactNode; sub?: ReactNode }) {
  return (
    <div className="flex flex-col">
      <span className="text-[0.8rem] text-muted">{label}</span>
      <span className="tabnum text-[1.1rem] font-bold text-navy">{value}</span>
      {sub && <span className="text-[0.8rem] text-muted">{sub}</span>}
    </div>
  )
}
