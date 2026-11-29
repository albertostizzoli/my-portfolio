import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Project } from '../../data/projects'
import { usePreferences } from '../../context/preferences'
import PrefsControls from '../layout/PrefsControls'
import SmoothLink from '../ui/SmoothLink'
import Tooltip from '../ui/Tooltip'

interface ProjectTopBarProps {
  slug: string
  previous: Project | undefined
  next: Project | undefined
}

const ARROW_BASE = 'flex h-9 w-9 items-center justify-center rounded-[10px] border border-line bg-surface'

interface ArrowProps {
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

// Barra in alto: indietro, breadcrumb, frecce tra progetti, tema e lingua
export default function ProjectTopBar({ slug, previous, next }: ProjectTopBarProps) {
  const { t } = usePreferences()
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4 font-mono text-sm">
      <SmoothLink
        to="/#projects"
        className="glow-card inline-flex items-center gap-2 rounded-[10px] border border-line bg-surface px-4 py-2 text-muted hover:text-accent"
      >
        <ArrowLeft size={16} /> {t.project.back} <span className="kbd">Esc</span>
      </SmoothLink>
      <div className="flex flex-wrap items-center gap-4">
        <p className="text-muted">
          <span className="text-accent">~/</span>
          {t.project.breadcrumb}/<span className="text-fg">{slug}</span>
        </p>
        <div className="flex gap-2">
          <ArrowButton target={previous} direction="prev" />
          <ArrowButton target={next} direction="next" />
        </div>
        <PrefsControls />
      </div>
    </div>
  )
}
