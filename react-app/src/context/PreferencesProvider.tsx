import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { languages, type Lang } from '../i18n/types'
import { ui } from '../i18n/ui'
import { runStateTransition } from '../lib/viewTransition'
import { PreferencesContext, type Preferences, type Theme } from './preferences'

const THEME_KEY = 'theme'
const LANG_KEY = 'lang'

// localStorage può non essere disponibile (navigazione privata, dati bloccati): ogni accesso è protetto
function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function writeStorage(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* preferenza non salvata: l'app funziona comunque */
  }
}

function initialTheme(): Theme {
  return readStorage(THEME_KEY) === 'light' ? 'light' : 'dark' // default: dark
}
function initialLang(): Lang {
  const saved = readStorage(LANG_KEY)
  return languages.find((l) => l === saved) ?? 'it' // default: italiano
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const [lang, setLangState] = useState<Lang>(initialLang)

  // applica le preferenze al documento e le salva
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    writeStorage(THEME_KEY, theme)
  }, [theme])
  useEffect(() => {
    document.documentElement.lang = lang
    writeStorage(LANG_KEY, lang)
  }, [lang])

  // Cambio tema graduale: dissolvenza dell'intera pagina (View Transitions API);
  // nei browser che non la supportano, transizione CSS sui colori; con "riduci movimento" il cambio è istantaneo.
  const toggleTheme = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    const apply = () => {
      root.dataset.theme = next
      flushSync(() => setTheme(next))
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply()
    } else if (typeof document.startViewTransition === 'function') {
      document.startViewTransition(apply)
    } else {
      root.classList.add('theme-fading')
      apply()
      window.setTimeout(() => root.classList.remove('theme-fading'), 450)
    }
  }, [theme])
  // Cambio lingua graduale: stessa dissolvenza del tema
  const setLang = useCallback(
    (l: Lang) => {
      if (l !== lang) runStateTransition(() => setLangState(l))
    },
    [lang],
  )

  const value = useMemo<Preferences>(
    () => ({ lang, setLang, theme, toggleTheme, t: ui[lang] }),
    [lang, setLang, theme, toggleTheme],
  )

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}
