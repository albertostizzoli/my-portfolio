import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { projects } from '../../data/projects'
import { skillFilters, skills, type Skill, type SkillFilter, type SkillLevel } from '../../data/skills'
import { usePreferences } from '../../context/preferences'
import FilterChips from '../ui/FilterChips'
import Modal from '../ui/Modal'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'

const LEVELS: SkillLevel[] = [1, 2, 3]

const slugOf = (skill: Skill) => skill.name.toLowerCase().replace(/\s+/g, '-')

// Tre puntini: quelli pieni indicano il livello (1 = base, 3 = avanzato)
function LevelDots({ level }: { level: SkillLevel }) {
  const { t } = usePreferences()
  return (
    <span role="img" aria-label={`${t.skills.level}: ${t.skills.levels[level]}`} className="flex gap-1">
      {LEVELS.map((i) => (
        <span key={i} className={`h-1.5 w-1.5 rounded-full ${i <= level ? 'bg-accent' : 'bg-line'}`} />
      ))}
    </span>
  )
}

// Titoli dei progetti del portfolio in cui compare la competenza
function projectNames(skill: Skill): string[] {
  const tag = skill.projectTag
  return tag ? projects.filter((p) => p.skills.includes(tag)).map((p) => p.title) : []
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4 border-t border-line py-3 first:border-t-0">
      <dt className="w-20 shrink-0 text-muted">{label}</dt>
      <dd className="m-0 min-w-0 flex-1">{children}</dd>
    </div>
  )
}

// Contenuto della modale: intestazione + stato, livello, esperienze e progetti.
// Stato e livello ci sono sempre; "Usata in" e "Progetti" solo se ci sono informazioni.
function SkillDetails({ skill }: { skill: Skill }) {
  const { t } = usePreferences()
  const names = projectNames(skill)
  return (
    <div className="p-6">
      <div className="flex items-center gap-4">
        <img src={skill.icon} alt="" className="h-14 w-14 shrink-0 object-contain" />
        <div className="min-w-0">
          <h3 className="text-xl font-bold">{skill.name}</h3>
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{skill.type}</p>
        </div>
      </div>
      <dl className="mt-5 font-mono text-sm">
        <Row label={t.skills.status}>
          {skill.main ? (
            <span className="text-accent">● {t.skills.inUse}</span>
          ) : (
            <span className="text-muted">○ {t.skills.notInUse}</span>
          )}
        </Row>
        <Row label={t.skills.level}>
          {skill.level ? (
            <span className="flex items-center gap-2">
              <LevelDots level={skill.level} />
              {t.skills.levels[skill.level]}
            </span>
          ) : (
            <span className="text-muted">—</span>
          )}
        </Row>
        {skill.usedIn && skill.usedIn.length > 0 && <Row label={t.skills.usedIn}>{skill.usedIn.join(', ')}</Row>}
        {names.length > 0 && <Row label={t.skills.projects}>{names.join(', ')}</Row>}
      </dl>
    </div>
  )
}

function SkillCard({ skill, onSelect }: { skill: Skill; onSelect: (skill: Skill) => void }) {
  const { t } = usePreferences()
  return (
    <button
      type="button"
      onClick={() => onSelect(skill)}
      aria-haspopup="dialog"
      className="glow-card relative flex w-full flex-col items-center gap-3 rounded-(--radius) border border-line bg-bg p-5 outline-none hover:-translate-y-1 focus-visible:border-accent"
    >
      {skill.main && (
        <span className="absolute right-3 top-3 flex items-center gap-1 font-mono text-[10px] text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {t.skills.main}
        </span>
      )}
      <img src={skill.icon} alt={skill.name} className="h-12 w-12 object-contain" />
      <span className="text-sm font-semibold">{skill.name}</span>
      {skill.level && <LevelDots level={skill.level} />}
      <span className="font-mono text-[10px] uppercase tracking-wider text-muted">{skill.type}</span>
    </button>
  )
}

// Suggerimento + legenda sotto i filtri (stato e livelli compaiono solo se presenti nei dati)
function Legend() {
  const { t } = usePreferences()
  const hasMain = skills.some((s) => s.main)
  const hasLevels = skills.some((s) => s.level)
  return (
    <p className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted">
      <span>{t.skills.hint}</span>
      {hasMain && (
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {t.skills.legendMain}
        </span>
      )}
      {hasLevels &&
        LEVELS.map((level) => (
          <span key={level} className="flex items-center gap-1.5">
            <LevelDots level={level} />
            {t.skills.levels[level]}
          </span>
        ))}
    </p>
  )
}

// Sezione 02: competenze con filtro per categoria (e "Principali"); un click apre la modale con i dettagli
export default function Skills() {
  const { t } = usePreferences()
  const [filter, setFilter] = useState<SkillFilter | ''>('')
  // `selected` resta valorizzata anche dopo la chiusura: il contenuto non sparisce durante l'animazione di uscita
  const [selected, setSelected] = useState<Skill | null>(null)
  const [open, setOpen] = useState(false)
  const select = useCallback((skill: Skill) => {
    setSelected(skill)
    setOpen(true)
  }, [])
  const close = useCallback(() => setOpen(false), [])
  const list = useMemo(
    () => skills.filter((s) => (filter === '' ? true : filter === 'MAIN' ? !!s.main : s.type === filter)),
    [filter],
  )
  return (
    <Section id="skills" tint>
      <SectionTitle n="02." label={t.sections.skills} />
      <FilterChips options={skillFilters} value={filter} onChange={setFilter} />
      <Legend />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {list.map((s) => (
          <SkillCard key={s.name} skill={s} onSelect={select} />
        ))}
      </div>
      <Modal open={open} onClose={close} title={selected ? `~/skills/${slugOf(selected)}` : ''} closeLabel={t.skills.close}>
        {selected && <SkillDetails skill={selected} />}
      </Modal>
    </Section>
  )
}
