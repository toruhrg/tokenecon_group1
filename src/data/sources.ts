import type { Source } from './types.ts'

// Real sources for every real-world statistic on the site (from docs/PROJECT_BRIEF.md).
export const sources: Source[] = [
  { id: 'jcast2011', label: 'J-CAST, Jun 10 2011', url: 'https://www.j-cast.com/2011/06/10097934.html?p=all' },
  { id: 'gj2012', label: 'Donation White Paper 2012 summary (JFRA)', url: 'https://jfra.jp/documents/GJ2012_summary.pdf' },
  { id: 'ishikawa', label: 'Ishikawa Prefecture, Jan 21 2025', url: 'https://www.pref.ishikawa.lg.jp/kisya/r6-1/documents/0121_15_kenfukukikakuchousei1.pdf' },
  { id: 'gj2025corr', label: 'Donation White Paper 2025, figure as corrected by JFRA', url: 'https://jfra.jp/pdf/gj2025_correction.pdf' },
  { id: 'cas2013', label: 'Cabinet Secretariat reference (2013 survey)', url: 'https://www.cas.go.jp/jp/seisaku/kyojo/dai1/sankou.pdf' },
  { id: 'bi2024', label: 'Business Insider Japan, Jan 19 2024', url: 'https://www.businessinsider.jp/article/281291/' },
  { id: 'tospo2023', label: 'Tokyo Sports', url: 'https://www.tokyo-sports.co.jp/articles/-/284236' },
  { id: 'coinpost', label: 'CoinPost', url: 'https://coinpost.jp/?p=502277' },
  { id: 'gj2025', label: 'Donation White Paper 2025 release', url: 'https://webtan.impress.co.jp/r/prtimes/items/000000049.000059179' },
  { id: 'caf2025', label: 'CAF World Giving Report 2025', url: 'https://kyodonewsprwire.jp/release/202507212441' },
  { id: 'hansmann', label: 'Hansmann (1980), The Role of Nonprofit Enterprise, Yale Law Journal', url: 'https://yalelawjournal.org/article/the-role-of-nonprofit-enterprise' },
  { id: 'gitcoin', label: 'gitcoin.co/about', url: 'https://gitcoin.co/about' },
  { id: 'gjplus2024', label: 'Donation White Paper Plus 2024 (Keidanren figure)', url: 'https://jfra.jp/wp/wp-content/uploads/2024/06/fb598bc8ceecc769cba068d94c49e144.pdf' },
  { id: 'satofuru', label: 'Satofuru disaster site release', url: 'https://netshop.impress.co.jp/r/prtimes/items/000001229.000025119' },
  { id: 'docomo', label: 'docomo Noto fundraiser report', url: 'https://www.docomo.ne.jp/corporate/csr/social/charity/report/noto_202401/' },
  { id: 'jpyccap', label: 'Impress Watch (JPYC launch limits)', url: 'https://www.watch.impress.co.jp/docs/news/2058390.html' },
]

export const sourceById = Object.fromEntries(sources.map((s) => [s.id, s]))
