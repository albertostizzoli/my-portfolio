import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Globe } from 'lucide-react'
import { usePreferences } from '../../context/preferences'
import { languageNames, languages } from '../../i18n/types'
import Tooltip from '../ui/Tooltip'

// Menu lingua a tendina: scala con qualsiasi numero di lingue in `languages`
export default function LanguageMenu() {
  const { lang, setLang, t } = usePreferences()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      const items = Array.from(root.current?.querySelectorAll<HTMLButtonElement>('[role="option"]') ?? [])
      const i = items.indexOf(document.activeElement as HTMLButtonElement)
      if (e.key === 'Escape') {
        e.stopPropagation() // chiude solo il menu, senza far scattare l'Esc "indietro" della pagina
        setOpen(false)
        root.current?.querySelector<HTMLButtonElement>('button')?.focus()
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        e.stopPropagation()
        const next = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length
        items[next]?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    // porta il focus sulla lingua attiva, per usare subito la tastiera
    root.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus()
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={root} className="relative">
      <Tooltip label={t.prefs.language} disabled={open}>
        <button
          onClick={() => setOpen(!open)}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`${t.prefs.language}: ${languageNames[lang]}`}
          className="glow-card flex h-8 items-center gap-1.5 rounded-xl border border-line px-2.5 font-mono text-xs font-bold uppercase text-muted hover:text-accent"
        >
          <Globe size={14} />
          {lang}
          <ChevronDown size={14} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </button>
      </Tooltip>
      {open && (
        <div
          role="listbox"
          aria-label={t.prefs.language}
          className="absolute right-0 top-full z-40 mt-2 min-w-40 overflow-hidden rounded-2xl border border-line bg-surface p-1 font-mono text-sm shadow-xl"
        >
          {languages.map((l) => (
            <button
              key={l}
              role="option"
              aria-selected={lang === l}
              lang={l}
              onClick={() => {
                setLang(l)
                setOpen(false)
              }}
              className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors duration-150 hover:bg-accent/10 focus-visible:bg-accent/10 focus-visible:outline-none ${
                lang === l ? 'text-accent' : 'text-fg'
              }`}
            >
              <span>{languageNames[l]}</span>
              {lang === l ? <Check size={14} /> : <span className="text-xs uppercase text-muted">{l}</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
