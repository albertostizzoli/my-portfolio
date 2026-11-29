import type { Experience } from '../../data/experiences'
import { usePreferences } from '../../context/preferences'
import WheelPicker from '../ui/WheelPicker'

type ExperiencePickerProps = {
  list: Experience[]
  active: number
  onChange: (index: number) => void
}

/** Selettore a ruota delle esperienze per schermi piccoli: una card alla volta, l'esperienza scelta compare sotto. */
export default function ExperiencePicker({ list, active, onChange }: ExperiencePickerProps) {
  const { t } = usePreferences()
  return (
    <WheelPicker
      className="md:hidden"
      items={list}
      active={active}
      onChange={onChange}
      getKey={(e) => e.title}
      label={t.sections.experience}
      prevLabel={t.experience.prev}
      nextLabel={t.experience.next}
      heightClass="h-36"
      renderItem={(e, i) => (
        <div className="flex h-full flex-col justify-center rounded-(--radius) border border-accent bg-[color-mix(in_srgb,var(--accent)_10%,var(--surface))] px-5 py-4 text-center">
          <span className="block font-mono text-xs text-accent">
            ● commit {String(list.length - i).padStart(2, '0')} · {i + 1}/{list.length}
          </span>
          <span className="mt-1.5 block truncate text-lg font-semibold text-fg">{e.title}</span>
          <span className="mt-0.5 block truncate font-mono text-sm text-fg/85">{e.period}</span>
        </div>
      )}
    />
  )
}
