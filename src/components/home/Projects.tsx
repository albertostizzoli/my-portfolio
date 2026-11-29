import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projectFilters, projects, type Project, type ProjectType } from '../../data/projects'
import { usePreferences } from '../../context/preferences'
import FilterChips from '../ui/FilterChips'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'
import SmoothLink from '../ui/SmoothLink'
import WheelPicker from '../ui/WheelPicker'

const CARD_BASE = 'glow-card group relative overflow-hidden rounded-(--radius) border border-line bg-surface'

// Contenuto di una card progetto: foto, sfumatura, titolo e tecnologie
function ProjectCardBody({ p, padding }: { p: Project; padding: string }) {
  return (
    <>
      <img
        src={p.image}
        alt={p.title}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-(--scrim-from) via-(--scrim-via) to-transparent" />
      <div className={`relative flex h-full flex-col justify-end text-(--media-fg) [text-shadow:0_1px_6px_rgb(0_0_0/0.6)] ${padding}`}>
        <span className="font-mono text-xs text-(--media-accent)">
          #{String(p.id).padStart(2, '0')} · {p.type}
        </span>
        <h3 className="mt-1 flex items-center gap-2 text-xl font-bold">
          {p.title}
          <ArrowUpRight size={18} className="text-(--media-accent) opacity-0 transition-all duration-200 group-hover:opacity-100" />
        </h3>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {p.skills.map((s) => (
            <span key={s} className="rounded-full border border-(--media-chip-border) bg-(--media-chip-bg) px-2 py-0.5 font-mono text-[10px]">
              {s}
            </span>
          ))}
        </div>
      </div>
    </>
  )
}

// Sezione 04: progetti con filtro; ogni card porta a /project/:id.
// Schermi piccoli: una card alla volta a ruota (l'elenco non si vede). Da md in su: bento grid.
export default function Projects() {
  const { t } = usePreferences()
  const [filter, setFilter] = useState<ProjectType | ''>('')
  const [active, setActive] = useState(0)
  const list = useMemo(() => projects.filter((p) => !filter || p.type === filter), [filter])
  const changeFilter = (value: ProjectType | '') => {
    setFilter(value)
    setActive(0) // la ruota riparte dalla prima card del nuovo elenco
  }
  return (
    <Section id="projects" tint>
      <SectionTitle n="04." label={t.sections.projects} />
      <FilterChips options={projectFilters} value={filter} onChange={changeFilter} />

      {/* schermi piccoli: a ruota; `key` rimonta la ruota quando cambia il filtro */}
      <WheelPicker
        key={filter}
        className="md:hidden"
        items={list}
        active={active}
        onChange={setActive}
        getKey={(p) => p.id}
        label={t.sections.projects}
        prevLabel={t.project.prev}
        nextLabel={t.project.next}
        heightClass="h-64"
        arrowClassName="text-(--media-accent) drop-shadow-[0_1px_3px_rgb(0_0_0/0.8)]"
        renderItem={(p) => (
          <SmoothLink to={`/project/${p.id}`} className={`${CARD_BASE} block h-full`}>
            <ProjectCardBody p={p} padding="px-5 pb-8 pt-5" />
          </SmoothLink>
        )}
      />

      {/* schermi grandi: bento grid con tutti i progetti */}
      <div className="hidden auto-rows-55 gap-4 md:grid md:grid-cols-3">
        {list.map((p, i) => (
          <SmoothLink
            key={p.id}
            to={`/project/${p.id}`}
            className={`${CARD_BASE} ${i % 7 === 0 ? 'md:col-span-2 md:row-span-2' : ''} ${i % 7 === 4 ? 'md:col-span-2' : ''}`}
          >
            <ProjectCardBody p={p} padding="p-5" />
          </SmoothLink>
        ))}
      </div>
    </Section>
  )
}
