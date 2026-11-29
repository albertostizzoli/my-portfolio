import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Project } from '../../data/projects'
import { usePreferences } from '../../context/preferences'
import PrefsControls from '../layout/PrefsControls'
import SmoothLink from '../ui/SmoothLink'
import Tooltip from '../ui/Tooltip'

type ProjectTopBarProps = {
  slug: string
  previous: Project | undefined
  next: Project | undefined
}

const ARROW_BASE = 'flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface'

type ArrowProps = {
  target: Project | undefined
  direction: 'prev' | 'next'
}

// Freccia compatta verso il progetto precedente/successivo (disattivata agli estremi)
function ArrowButton({ target, direction }: ArrowProps) {
  const { t } = usePreferences()
  const Icon = direction === 'prev' ? ArrowLeft : ArrowRight
  const label = direction === 'prev' ? t.project.prev : t.project.next
  if (!target)
    return (
      <Tooltip label={direction === 'prev' ? t.project.first : t.project.last}>
        <span
          role="img"
          aria-disabled="true"
          aria-label={direction === 'prev' ? t.project.first : t.project.last}
          className={`${ARROW_BASE} cursor-not-allowed text-muted opacity-40`}
        >
          <Icon size={16} />
        </span>
      </Tooltip>
    )
  return (
    <Tooltip label={target.title}>
      <SmoothLink
        to={`/project/${target.id}`}
        aria-label={`${label}: ${target.title}`}
        className={`glow-card ${ARROW_BASE} text-muted hover:text-accent`}
      >
        <Icon size={16} />
      </SmoothLink>
    </Tooltip>
  )
}

// Barra in alto, identica alla Navbar della home: capsula flottante semi-trasparente, che scorre con la pagina (non è fissa)
// con 16px di spazio sopra, e la griglia dello sfondo visibile tutto intorno.
// Contenuto: indietro, breadcrumb, frecce tra progetti, tema e lingua.
// Su schermi piccoli: prima riga "Indietro" + tema/lingua, seconda riga breadcrumb + frecce.
// Da `md` in su tutto sta su una riga: Indietro a sinistra, il resto a destra.
export default function ProjectTopBar({ slug, previous, next }: ProjectTopBarProps) {
  const { t } = usePreferences()
  return (
    <header className="relative z-30 px-3 pt-4">
      <nav className="mx-auto max-w-5xl rounded-3xl border border-line bg-surface/70 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-3 font-mono text-sm">
          <SmoothLink
            to="/#projects"
            className="glow-card order-1 inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2 text-muted hover:text-accent md:order-none"
          >
            <ArrowLeft size={16} /> {t.project.back} <span className="kbd hidden sm:inline">Esc</span>
          </SmoothLink>
          <div className="contents md:flex md:flex-wrap md:items-center md:gap-4">
            <div className="order-3 flex w-full items-center justify-between gap-4 md:order-none md:w-auto md:justify-start">
              <p className="text-fg/85">
                <span className="text-accent">~/</span>
                {t.project.breadcrumb}/<span className="text-fg">{slug}</span>
              </p>
              <div className="flex gap-2">
                <ArrowButton target={previous} direction="prev" />
                <ArrowButton target={next} direction="next" />
              </div>
            </div>
            <div className="order-2 md:order-none">
              <PrefsControls />
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
