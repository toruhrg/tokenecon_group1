import { useContext } from 'react'
import { I18nContext, type I18n } from './I18nProvider.tsx'

export function useT(): I18n {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useT must be used inside I18nProvider')
  return ctx
}
