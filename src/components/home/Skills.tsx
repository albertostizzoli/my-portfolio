import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { projects } from '../../data/projects'
import { skillFilters, skills, type Skill, type SkillFilter, type SkillLevel } from '../../data/skills'
import { usePreferences } from '../../context/preferences'
import FilterChips from '../ui/FilterChips'
import Modal from '../ui/Modal'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'

const LEVELS: SkillLevel[] = [1, 2, 3, 4]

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
      <dt className="w-20 shrink-0 text-fg/85">{label}</dt>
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
          <p className="font-mono text-[11px] uppercase tracking-wider text-fg/85">{skill.type}</p>
        </div>
      </div>
      <dl className="mt-5 font-mono text-sm">
        <Row label={t.skills.status}>
          {skill.main ? (
            <span className="text-accent">● {t.skills.inUse}</span>
          ) : (
            <span className="text-fg/85">○ {t.skills.notInUse}</span>
          )}
        </Row>
        <Row label={t.skills.level}>
          {skill.level ? (
            <>
              <span className="flex items-center gap-2">
                <LevelDots level={skill.level} />
                {t.skills.levels[skill.level]}
              </span>
              {/* cosa significa il livello: evita che "Avanzato" venga letto come "senior" */}
              <span className="mt-1.5 block text-xs leading-snug text-fg/85">{t.skills.levelHints[skill.level]}</span>
            </>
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
      className="glow-card relative flex w-full flex-col items-center gap-3 rounded-(--radius) border border-line bg-bg px-5 pb-5 pt-8 outline-none hover:-translate-y-1 focus-visible:border-accent"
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
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg/85">{skill.type}</span>
    </button>
  )
}

/**
 * Schermi piccoli: le competenze scorrono in orizzontale a "pagine" di 4 card (2 colonne x 2 righe)
 * che occupano tutta la larghezza, senza card che sporgono. Ogni scorrimento si aggancia alla pagina
 * successiva; sotto, dei pallini indicano la pagina e permettono di spostarsi con un click.
 * Rotella e trackpad: una pagina per gesto (agli estremi scorre la pagina del sito).
 */
const PER_PAGE = 4
const WHEEL_GESTURE_GAP_MS = 90

function SkillCarousel({ list, onSelect, label }: { list: Skill[]; onSelect: (skill: Skill) => void; label: string }) {
  const { t } = usePreferences()
  const box = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  const pages = Math.ceil(list.length / PER_PAGE)
  const current = useRef(0) // pagina mostrata
  const target = useRef(0) // pagina verso cui si sta andando (anche durante uno scorrimento animato)
  const lastWheel = useRef(0)
  const settle = useRef<number | undefined>(undefined)

  // larghezza di una pagina = larghezza visibile + spazio tra le colonne
  const pageWidth = useCallback((el: HTMLElement) => el.clientWidth + (parseFloat(getComputedStyle(el).columnGap) || 0), [])
  const smooth = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth')

  const goTo = useCallback(
    (index: number) => {
      const el = box.current
      if (!el) return
      target.current = index
      el.scrollTo({ left: index * pageWidth(el), behavior: smooth() })
    },
    [pageWidth],
  )

  useEffect(() => {
    const el = box.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 1 // l'ultima pagina può essere più corta
      const index = atEnd ? pages - 1 : Math.min(pages - 1, Math.max(0, Math.round(el.scrollLeft / pageWidth(el))))
      current.current = index
      setPage(index)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
      window.clearTimeout(settle.current)
      settle.current = window.setTimeout(() => {
        target.current = current.current
      }, 120)
    }
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return // lo scorrimento orizzontale è già gestito dal browser
      const next = Math.min(pages - 1, Math.max(0, target.current + Math.sign(e.deltaY)))
      if (next === target.current) return
      e.preventDefault()
      const now = performance.now()
      const newGesture = now - lastWheel.current > WHEEL_GESTURE_GAP_MS
      lastWheel.current = now
      if (newGesture) goTo(next)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      el.removeEventListener('scroll', onScroll)
      el.removeEventListener('wheel', onWheel)
      cancelAnimationFrame(raf)
      window.clearTimeout(settle.current)
    }
  }, [goTo, pageWidth, pages])

  return (
    <div className="md:hidden">
      {/* il padding verticale evita che l'ombra e il sollevamento in hover vengano tagliati */}
      <div
        ref={box}
        tabIndex={0}
        role="group"
        aria-label={label}
        className="-my-3 grid auto-cols-[calc((100%-1rem)/2)] grid-flow-col grid-rows-2 gap-4 snap-x snap-mandatory overflow-x-auto py-3 outline-none scrollbar-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-scrollbar]:hidden"
      >
        {list.map((s, i) => (
          // lo scatto è solo sulla prima colonna di ogni pagina
          <div key={s.name} className={i % PER_PAGE < 2 ? 'snap-start' : ''}>
            <SkillCard skill={s} onSelect={onSelect} />
          </div>
        ))}
      </div>
      {pages > 1 && (
        <div className="mt-5 flex justify-center">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`${t.skills.page} ${i + 1}/${pages}`}
              aria-current={i === page}
              className="group flex h-6 items-center px-1 outline-none"
            >
              <span
                className={`h-2 rounded-full transition-all duration-200 group-focus-visible:ring-2 group-focus-visible:ring-accent ${
                  i === page ? 'w-6 bg-accent' : 'w-2 bg-line group-hover:bg-muted'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// Suggerimento + legenda sotto i filtri (stato e livelli compaiono solo se presenti nei dati)
function Legend() {
  const { t } = usePreferences()
  const hasMain = skills.some((s) => s.main)
  const hasLevels = skills.some((s) => s.level)
  return (
    <p className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-fg/85">
      <span>{t.skills.hint}</span>
      {hasMain && (
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {t.skills.legendMain}
        </span>
      )}
      {hasLevels &&
        LEVELS.map((level) => (
          <span key={level} title={t.skills.levelHints[level]} className="flex items-center gap-1.5">
            <LevelDots level={level} />
            {t.skills.levels[level]}
          </span>
        ))}
    </p>
  )
}

// Sezione 02: competenze con filtro per categoria (e "In uso"); un click apre la modale con i dettagli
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
      {/* schermi piccoli: carosello orizzontale; `key` lo riporta all'inizio quando cambia il filtro */}
      <SkillCarousel key={filter} list={list} onSelect={select} label={t.sections.skills} />
      {/* schermi grandi: griglia con tutte le competenze */}
      <div className="hidden gap-4 md:grid md:grid-cols-4 lg:grid-cols-5">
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
