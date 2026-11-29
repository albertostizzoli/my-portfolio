import { usePreferences } from '../../context/preferences'
import { runStateTransition } from '../../lib/viewTransition'
import type { Localized } from '../../i18n/types'

type FilterOption<T extends string> = {
  value: T | ''
  label: Localized<string>
}

type FilterChipsProps<T extends string> = {
  options: FilterOption<T>[]
  value: T | ''
  onChange: (value: T | '') => void
}

// Filtri stile flag da riga di comando: --tutti --front-end ...
export default function FilterChips<T extends string>({ options, value, onChange }: FilterChipsProps<T>) {
  const { lang } = usePreferences()
  return (
    <div className="mb-8 flex flex-wrap gap-2 font-mono">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => value !== o.value && runStateTransition(() => onChange(o.value))}
          aria-pressed={value === o.value}
          className={`rounded-full border px-3 py-1.5 text-xs transition-all duration-200 ${
            value === o.value ? 'border-accent bg-accent text-accent-fg' : 'border-line bg-surface text-fg/85 hover:border-accent hover:text-fg'
          }`}
        >
          --{o.label[lang].toLowerCase()}
        </button>
      ))}
    </div>
  )
}
