import { createContext, useContext } from 'react'
import type { Lang } from '../i18n/types'
import type { UiStrings } from '../i18n/ui'

export type Theme = 'dark' | 'light'

export interface Preferences {
  lang: Lang
  setLang: (lang: Lang) => void
  theme: Theme
  toggleTheme: () => void
  /** Testi dell'interfaccia nella lingua corrente */
  t: UiStrings
}

export const PreferencesContext = createContext<Preferences | null>(null)

export function usePreferences(): Preferences {
  const ctx = useContext(PreferencesContext)
  if (!ctx) throw new Error('usePreferences deve essere usato dentro <PreferencesProvider>')
  return ctx
}
