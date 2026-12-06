import type { Lang } from '../i18n/types.ts'

function trim(n: number, digits = 3): string {
  const v = Number(n.toPrecision(digits))
  return v.toLocaleString('en-US', { maximumFractionDigits: 2 })
}

/** Yen with bn/m in English and 兆/億/万 in Japanese. */
export function formatYen(n: number, lang: Lang): string {
  const abs = Math.abs(n)
  const sign = n < 0 ? '-' : ''
  if (lang === 'ja') {
    if (abs >= 1e12) return `${sign}${trim(abs / 1e12, 4)}兆円`
    if (abs >= 1e8) return `${sign}${trim(abs / 1e8, 4)}億円`
    if (abs >= 1e4) return `${sign}${trim(abs / 1e4, 4)}万円`
    return `${sign}${trim(abs, 4)}円`
  }
  if (abs >= 1e12) return `${sign}¥${trim(abs / 1e12, 4)} trillion`
  if (abs >= 1e9) return `${sign}¥${trim(abs / 1e9)}bn`
  if (abs >= 1e6) return `${sign}¥${trim(abs / 1e6)}m`
  return `${sign}¥${trim(abs, 6)}`
}

export function formatNumber(n: number): string {
  return n.toLocaleString('en-US', { maximumFractionDigits: 2 })
}

export function formatDate(iso: string, lang: Lang): string {
  const d = new Date(iso)
  return d.toLocaleDateString(lang === 'ja' ? 'ja-JP' : 'en-GB', { year: 'numeric', month: 'short', day: 'numeric' })
}

export function formatDateTime(iso: string, lang: Lang): string {
  const d = new Date(iso)
  return d.toLocaleString(lang === 'ja' ? 'ja-JP' : 'en-GB', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}
