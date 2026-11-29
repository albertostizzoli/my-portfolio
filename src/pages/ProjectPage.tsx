import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import type { TabId } from '../data/projectTabs'
import { usePreferences } from '../context/preferences'
import { useShortcuts } from '../hooks/useShortcuts'
import { useSmoothNavigate } from '../hooks/useSmoothNavigate'
import Footer from '../components/layout/Footer'
import ProjectEditor from '../components/project/ProjectEditor'
import ProjectPager from '../components/project/ProjectPager'
import ProjectTopBar from '../components/project/ProjectTopBar'
import Window from '../components/ui/Window'
import NotFoundPage from './NotFoundPage'

function ProjectView({ index }: { index: number }) {
  const { t } = usePreferences()
  const navigate = useSmoothNavigate()
  const [tab, setTab] = useState<TabId>('description')
  const project = projects[index]
  const previous = projects[index - 1]
  const next = projects[index + 1]
  const slug = project.title.toLowerCase().replace(/\s+/g, '-')

  useShortcuts({
    Escape: () => navigate('/#projects'),
    ArrowLeft: () => previous && navigate(`/project/${previous.id}`),
    ArrowRight: () => next && navigate(`/project/${next.id}`),
    '1': () => setTab('description'),
    '2': () => setTab('technologies'),
    '3': () => setTab('type'),
    '4': () => setTab('links'),
  })

  return (
    <div className="min-h-screen font-body text-fg">
      <header className="relative">
        {/* sfumatura leggera: la griglia dello sfondo resta visibile ma più tenue ai bordi dell'intestazione */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,color-mix(in_srgb,var(--bg)_30%,transparent)_85%)]" />
        <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-8 md:px-8">
          <ProjectTopBar slug={slug} previous={previous} next={next} />

          <p className="font-mono text-sm text-accent">
            {'//'} {t.project.counter(String(project.id).padStart(2, '0'), projects.length)}
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-6xl">{project.title}</h1>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
        <div className="flex flex-col gap-4">
          {/* anteprima a tutta larghezza, con la sua proporzione originale */}
          <Window title={`${slug}/preview.png`}>
            <img src={project.image} alt={project.title} className="block w-full" />
          </Window>
          <ProjectEditor project={project} slug={slug} active={tab} onChange={setTab} />
        </div>

        <ProjectPager previous={previous} next={next} />
      </div>
      <Footer />
    </div>
  )
}

// Pagina 2: dettaglio progetto. La key rimonta la vista a ogni cambio progetto,
// così si riparte sempre dalla scheda "Descrizione".
export default function ProjectPage() {
  const { id } = useParams()
  const index = projects.findIndex((p) => String(p.id) === id)
  if (index === -1) return <NotFoundPage />
  return <ProjectView key={id} index={index} />
}
