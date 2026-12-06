import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { en } from './en.ts'
import { ja } from './ja.ts'
import type { L10n, Lang } from './types.ts'

export type Key = keyof typeof en
type Vars = Record<string, string | number>

export interface I18n {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: Key, vars?: Vars) => string
  tl: (text: L10n) => string
}

export const I18nContext = createContext<I18n | null>(null)
const STORAGE_KEY = 'tsunagu.lang'

function readLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'ja' ? 'ja' : 'en'
  } catch {
    return 'en'
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      /* storage may be unavailable */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<I18n>(() => {
    const dict: Record<string, string> = lang === 'ja' ? ja : en
    return {
      lang,
      setLang,
      t: (key, vars) => {
        let s = dict[key] ?? en[key] ?? key
        if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v))
        return s
      },
      tl: (text) => text[lang],
    }
  }, [lang, setLang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
