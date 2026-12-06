import { useState } from 'react'
import { Link } from 'react-router'
import { BadgeShields, DemoPill, Icon, PageHeader, Progress } from '../components/ui.tsx'
import { disaster } from '../data/demo.ts'
import type { Category } from '../data/types.ts'
import { formatDate, formatNumber } from '../lib/format.ts'
import { useT } from '../i18n/useT.ts'
import type { Key } from '../i18n/I18nProvider.tsx'
import { useDemo } from '../state/DemoStore.tsx'

const FILTERS: { id: 'all' | Category; key: Key }[] = [
  { id: 'all', key: 'campaigns.filter.all' },
  { id: 'food', key: 'campaigns.filter.food' },
  { id: 'housing', key: 'campaigns.filter.housing' },
  { id: 'elderly', key: 'campaigns.filter.elderly' },
]
export const CATEGORY_KEY: Record<Category, Key> = { food: 'campaigns.filter.food', housing: 'campaigns.filter.housing', elderly: 'campaigns.filter.elderly' }

export default function Campaigns() {
  const { t, tl, lang } = useT()
  const { state, npo } = useDemo()
  const [filter, setFilter] = useState<'all' | Category>('all')
  const list = state.campaigns.filter((c) => filter === 'all' || c.category === filter)

  return (
    <>
      <PageHeader eyebrow={t('campaigns.eyebrow')} title={t('campaigns.title')} lead={t('campaigns.lead')} />

      <div className="mb-5 flex items-start gap-3 rounded-2xl border border-amber-dark/40 bg-amber-soft p-4">
        <Icon name="alert" className="mt-0.5 h-6 w-6 text-amber-dark" />
        <div>
          <p className="m-0 font-bold text-navy">{t('campaigns.banner', { date: formatDate(disaster.date, lang) })}</p>
          <p className="m-0 text-[0.92rem]">{t('campaigns.banner.note')}</p>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label={t('campaigns.filter.label')}>
        {FILTERS.map((f) => (
          <button key={f.id} type="button" className="btn btn-secondary" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{t(f.key)}</button>
        ))}
      </div>

      <ul className="m-0 mb-8 grid list-none gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => {
          const n = npo(c.npoId)!
          const released = c.tranches.filter((x) => x.status === 'released').length
          return (
            <li key={c.id} className="card flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-sky-soft px-2.5 py-0.5 text-[0.8rem] font-semibold text-sky">{t(CATEGORY_KEY[c.category])}</span>
                <DemoPill />
              </div>
              <h2 className="m-0 text-[1.15rem] font-bold">{tl(c.title)}</h2>
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold">{tl(n.name)}</span>
                <BadgeShields level={n.badgeLevel} />
              </div>
              <p className="m-0 text-[0.93rem] text-muted">{tl(c.summary)}</p>
              <div className="mt-auto flex flex-col gap-1.5 pt-1">
                <Progress value={c.raisedJPYC} max={c.goalJPYC} label={t('campaigns.raised')} />
                <p className="tabnum m-0 text-[0.92rem]"><strong>{formatNumber(c.raisedJPYC)}</strong> / {formatNumber(c.goalJPYC)} JPYC</p>
                <p className="tabnum m-0 text-[0.88rem] text-muted">{t('campaigns.tranchesReleased', { a: released, b: c.tranches.length })} · {t('campaigns.stake')}: {formatNumber(n.stakeTSG + n.supportLoanTSG)} TSG</p>
                <Link to={`/campaigns/${c.id}`} className="btn btn-primary mt-1">{t('campaigns.view')} <Icon name="arrow" /></Link>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
