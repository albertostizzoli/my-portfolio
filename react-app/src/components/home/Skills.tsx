import { useMemo, useState } from 'react'
import { skillFilters, skills, type SkillType } from '../../data/skills'
import { usePreferences } from '../../context/preferences'
import FilterChips from '../ui/FilterChips'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'

// Sezione 02: competenze con filtro per categoria
export default function Skills() {
  const { t } = usePreferences()
  const [filter, setFilter] = useState<SkillType | ''>('')
  const list = useMemo(() => skills.filter((s) => !filter || s.type === filter), [filter])
  return (
    <Section id="skills" tint>
      <SectionTitle n="02." label={t.sections.skills} />
      <FilterChips options={skillFilters} value={filter} onChange={setFilter} />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {list.map((s) => (
          <div key={s.name} className="glow-card flex flex-col items-center gap-3 rounded-(--radius) border border-line bg-bg p-5 hover:-translate-y-1">
            <img src={s.icon} alt={s.name} className="h-12 w-12 object-contain" />
            <span className="text-sm font-semibold">{s.name}</span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted">{s.type}</span>
          </div>
        ))}
      </div>
    </Section>
  )
}
