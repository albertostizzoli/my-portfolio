import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projectFilters, projects, type ProjectType } from '../../data/projects'
import { usePreferences } from '../../context/preferences'
import FilterChips from '../ui/FilterChips'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'
import SmoothLink from '../ui/SmoothLink'

// Sezione 04: progetti in bento grid con filtro; ogni card porta a /project/:id
export default function Projects() {
  const { t } = usePreferences()
  const [filter, setFilter] = useState<ProjectType | ''>('')
  const list = useMemo(() => projects.filter((p) => !filter || p.type === filter), [filter])
  return (
    <Section id="projects" tint>
      <SectionTitle n="04." label={t.sections.projects} />
      <FilterChips options={projectFilters} value={filter} onChange={setFilter} />
      <div className="grid auto-rows-55 gap-4 md:grid-cols-3">
        {list.map((p, i) => (
          <SmoothLink
            key={p.id}
            to={`/project/${p.id}`}
            className={`glow-card group relative overflow-hidden rounded-(--radius) border border-line bg-surface ${
              i % 7 === 0 ? 'md:col-span-2 md:row-span-2' : ''
            } ${i % 7 === 4 ? 'md:col-span-2' : ''}`}
          >
            <img
              src={p.image}
              alt={p.title}
              className="absolute inset-0 h-full w-full object-cover opacity-(--media-img-opacity) transition-all duration-500 group-hover:scale-105 group-hover:opacity-(--media-img-opacity-hover)"
            />
            <div className="absolute inset-0 bg-linear-to-t from-(--scrim-from) via-(--scrim-via) to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-5 text-(--media-fg)">
              <span className="font-mono text-xs text-(--media-accent)">
                #{String(p.id).padStart(2, '0')} · {p.type}
              </span>
              <h3 className="mt-1 flex items-center gap-2 text-xl font-bold">
                {p.title}
                <ArrowUpRight size={18} className="text-(--media-accent) opacity-0 transition-all duration-200 group-hover:opacity-100" />
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.skills.map((s) => (
                  <span key={s} className="rounded-md border border-(--media-chip-border) bg-(--media-chip-bg) px-2 py-0.5 font-mono text-[10px]">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </SmoothLink>
        ))}
      </div>
    </Section>
  )
}
