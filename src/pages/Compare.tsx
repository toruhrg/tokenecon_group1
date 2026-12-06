import { useState } from 'react'
import { Icon, PageHeader, Section, SourceNote } from '../components/ui.tsx'
import { compareRows, unsolved, type Mark } from '../data/content.ts'
import { useT } from '../i18n/useT.ts'
import type { Key } from '../i18n/I18nProvider.tsx'

const COLS: Key[] = ['compare.col.1', 'compare.col.2', 'compare.col.3', 'compare.col.4', 'compare.col.5', 'compare.col.6']
const MARK: Record<Mark, { sym: string; cls: string; key: Key }> = {
  yes: { sym: '✓', cls: 'bg-teal-soft text-teal-dark border-teal/40', key: 'compare.mark.yes' },
  partial: { sym: '△', cls: 'bg-amber-soft text-amber-dark border-amber-dark/40', key: 'compare.mark.partial' },
  no: { sym: '✗', cls: 'bg-danger-soft text-danger border-danger/30', key: 'compare.mark.no' },
}

export default function Compare() {
  const { t, tl } = useT()
  const [sel, setSel] = useState<{ row: number; col: number }>({ row: 4, col: 2 })
  const row = compareRows[sel.row]
  const cell = row.marks[sel.col]

  return (
    <>
      <PageHeader eyebrow={t('compare.eyebrow')} title={t('compare.title')} lead={t('compare.lead')} />

      <Section title={t('compare.table.title')} lead={t('compare.tapHint')}>
        <div className="card scroll-x !p-0">
          <table className="w-full min-w-[640px] border-collapse text-[0.9rem]">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 bg-white px-3 py-2 text-left align-bottom font-semibold">{t('compare.system')}</th>
                {COLS.map((c) => <th key={c} className="px-1.5 py-2 text-center align-bottom text-[0.8rem] font-semibold leading-tight">{t(c)}</th>)}
              </tr>
            </thead>
            <tbody>
              {compareRows.map((r, ri) => (
                <tr key={r.id} className={`border-t border-line ${r.id === 'tsunagu' ? 'bg-teal-soft/50' : ''}`}>
                  <th scope="row" className={`sticky left-0 z-10 max-w-[150px] px-3 py-2 text-left font-bold text-navy ${r.id === 'tsunagu' ? 'bg-[#eff7f6]' : 'bg-white'}`}>{tl(r.name)}</th>
                  {r.marks.map((m, ci) => {
                    const active = sel.row === ri && sel.col === ci
                    return (
                      <td key={ci} className="px-1 py-1.5 text-center">
                        <button
                          type="button"
                          onClick={() => setSel({ row: ri, col: ci })}
                          aria-pressed={active}
                          title={tl(m.note)}
                          aria-label={`${tl(r.name)}, ${t(COLS[ci])}: ${t(MARK[m.mark].key)}. ${tl(m.note)}`}
                          className={`h-[44px] w-[44px] cursor-pointer rounded-xl border text-[1.15rem] font-bold ${MARK[m.mark].cls} ${active ? 'ring-3 ring-navy' : ''}`}
                        >
                          {MARK[m.mark].sym}
                        </button>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card flex flex-col gap-1 border-2 !border-navy" aria-live="polite">
          <p className="m-0 text-[0.85rem] font-semibold text-muted">{tl(row.name)} · {t(COLS[sel.col])}</p>
          <p className="m-0 flex items-start gap-2 text-[1.02rem]">
            <span className={`inline-flex h-7 min-w-7 items-center justify-center rounded-lg border font-bold ${MARK[cell.mark].cls}`}>{MARK[cell.mark].sym}</span>
            <span><strong>{t(MARK[cell.mark].key)}.</strong> {tl(cell.note)}</span>
          </p>
        </div>

        <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-[0.85rem] text-muted">
          {(['yes', 'partial', 'no'] as const).map((m) => <li key={m}><strong>{MARK[m].sym}</strong> {t(MARK[m].key)}</li>)}
          <li>{t('compare.assessment')}</li>
        </ul>
      </Section>

      <Section title={t('compare.what.title')}>
        <div className="grid gap-3 sm:grid-cols-2">
          {compareRows.slice(0, 4).map((r) => (
            <div key={r.id} className="card flex flex-col gap-1">
              <h3 className="m-0 text-[1.05rem] font-bold">{tl(r.name)}</h3>
              <p className="m-0 text-[0.93rem]">{tl(r.what)}</p>
              {r.sourceId && <SourceNote id={r.sourceId} />}
            </div>
          ))}
        </div>
      </Section>

      <Section title={t('compare.unsolved.title')} lead={t('compare.unsolved.lead')}>
        <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
          {unsolved.map((u, i) => (
            <li key={i} className="card flex gap-3">
              <span className="tabnum flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy font-bold text-white">{i + 1}</span>
              <div>
                <h3 className="m-0 text-[1.05rem] font-bold">{tl(u.title)}</h3>
                <p className="mb-0 mt-1 text-[0.95rem]">{tl(u.text)}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="m-0 flex items-center gap-1 text-[0.92rem] text-muted"><Icon name="alert" className="h-4 w-4" />{t('compare.honest')}</p>
      </Section>
    </>
  )
}
