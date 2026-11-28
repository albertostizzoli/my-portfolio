import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Project } from '../../data/projects'
import SmoothLink from '../ui/SmoothLink'

interface ProjectPagerProps {
  previous: Project | undefined
  next: Project | undefined
}

const LINK_CLASS =
  'glow-card inline-flex items-center gap-2 rounded-[10px] border border-line bg-surface px-4 py-2.5 text-muted hover:text-accent'

// In fondo alla pagina: progetto precedente e successivo, con il titolo
export default function ProjectPager({ previous, next }: ProjectPagerProps) {
  return (
    <div className="mt-8 flex justify-between gap-4 font-mono text-sm">
      {previous ? (
        <SmoothLink to={`/project/${previous.id}`} className={LINK_CLASS}>
          <ArrowLeft size={16} /> {previous.title}
        </SmoothLink>
      ) : (
        <span />
      )}
      {next && (
        <SmoothLink to={`/project/${next.id}`} className={LINK_CLASS}>
          {next.title} <ArrowRight size={16} />
        </SmoothLink>
      )}
    </div>
  )
}
