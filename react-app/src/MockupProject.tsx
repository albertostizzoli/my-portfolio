import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { projects } from './data/projects'
import { usePreferences } from './context/preferences'
import { useShortcuts } from './hooks/useShortcuts'
import { Footer, GithubIcon, PrefsControls, Window } from './MockupParts'

type TabId = 'description' | 'technologies' | 'type' | 'links'

// Le 4 schede del vecchio sito, presentate come file aperti in un editor
const tabs: { id: TabId; file: string }[] = [
  { id: 'description', file: 'README.md' },
  { id: 'technologies', file: 'stack.json' },
  { id: 'type', file: 'type.txt' },
  { id: 'links', file: 'links.sh' },
]

function ProjectView({ id }: { id: string | undefined }) {
  const { lang, t } = usePreferences()
  const navigate = useNavigate()
  const index = projects.findIndex((p) => String(p.id) === id)
  const project = projects[index]
  const [active, setActive] = useState<TabId>('description')

  const goBack = () => navigate('/#projects')
  const go = (delta: number) => {
    const next = projects[index + delta]
    if (next) navigate(`/project/${next.id}`)
  }

  useShortcuts({
    Escape: goBack,
    ArrowLeft: () => go(-1),
    ArrowRight: () => go(1),
    '1': () => setActive('description'),
    '2': () => setActive('technologies'),
    '3': () => setActive('type'),
    '4': () => setActive('links'),
  })

  if (!project)
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg px-5 text-center font-mono text-fg">
        <p className="text-6xl font-bold text-accent">404</p>
        <p className="text-muted">$ cd project/{id}: No such file or directory</p>
        <Link to="/#projects" className="rounded-(--radius) bg-accent px-5 py-2.5 font-bold text-accent-fg">
          cd ..
        </Link>
      </div>
    )

  const slug = project.title.toLowerCase().replace(/\s+/g, '-')
  const activeFile = tabs.find((tab) => tab.id === active)?.file

  return (
    <div className="min-h-screen bg-bg font-body text-fg">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-8 md:px-8">
        {/* barra superiore: indietro + breadcrumb + navigazione progetti + preferenze */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 font-mono text-sm">
          <Link
            to="/#projects"
            className="glow-card inline-flex items-center gap-2 rounded-[10px] border border-line bg-surface px-4 py-2 text-muted hover:text-accent"
          >
            <ArrowLeft size={16} /> {t.project.back} <span className="kbd">Esc</span>
          </Link>
          <div className="flex flex-wrap items-center gap-4">
            <p className="text-muted">
              <span className="text-accent">~/</span>
              {t.project.breadcrumb}/<span className="text-fg">{slug}</span>
            </p>
            {/* navigazione compatta tra progetti (stessa azione dei tasti ← →) */}
            <div className="flex gap-2">
              {[-1, 1].map((delta) => {
                const target = projects[index + delta]
                const Icon = delta < 0 ? ArrowLeft : ArrowRight
                const label = delta < 0 ? t.project.prev : t.project.next
                const base = 'flex h-9 w-9 items-center justify-center rounded-[10px] border border-line bg-surface'
                return target ? (
                  <Link
                    key={delta}
                    to={`/project/${target.id}`}
                    title={`${label}: ${target.title} (${delta < 0 ? '←' : '→'})`}
                    aria-label={`${label}: ${target.title}`}
                    className={`glow-card ${base} text-muted hover:text-accent`}
                  >
                    <Icon size={16} />
                  </Link>
                ) : (
                  <span
                    key={delta}
                    aria-disabled="true"
                    title={delta < 0 ? t.project.first : t.project.last}
                    className={`${base} cursor-not-allowed text-muted opacity-40`}
                  >
                    <Icon size={16} />
                  </span>
                )
              })}
            </div>
            <PrefsControls />
          </div>
        </div>

        <p className="font-mono text-sm text-accent">
          {'//'} {t.project.counter(String(project.id).padStart(2, '0'), projects.length)}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-6xl">{project.title}</h1>

        <div className="mt-10 flex flex-col gap-4">
          {/* anteprima a tutta larghezza */}
          <Window title={`${slug}/preview.png`}>
            <img src={project.image} alt={project.title} className="block w-full" />
          </Window>

          {/* editor con le schede */}
          <Window title={`${slug}/${activeFile}`} className="flex flex-col">
            <div role="tablist" className="flex overflow-x-auto border-b border-line bg-bg/60 font-mono text-xs">
              {tabs.map((tab, i) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active === tab.id}
                  onClick={() => setActive(tab.id)}
                  className={`shrink-0 border-r border-line px-4 py-3 transition-colors duration-200 ${
                    active === tab.id ? 'border-b-2 border-b-accent bg-surface text-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  <span className="mr-2 text-muted">{i + 1}</span>
                  {t.project.tabs[tab.id]}
                </button>
              ))}
            </div>

            <div className="min-h-64 flex-1 p-6" role="tabpanel">
              {active === 'description' && <p className="leading-relaxed text-muted">{project.description[lang]}</p>}

              {active === 'technologies' && (
                <div className="flex flex-wrap gap-2 font-mono text-sm">
                  {project.skills.map((s) => (
                    <span key={s} className="rounded-md border border-line bg-bg px-3 py-1.5 text-accent">
                      {s}
                    </span>
                  ))}
                </div>
              )}

              {active === 'type' && (
                <span className="inline-block rounded-md border border-accent/50 bg-accent/10 px-4 py-2 font-mono text-sm font-bold text-accent">
                  {project.type}
                </span>
              )}

              {active === 'links' && (
                <div className="flex flex-col gap-3 font-mono text-sm">
                  {project.site && (
                    <a
                      href={project.site}
                      target="_blank"
                      rel="noreferrer"
                      className="glow-card inline-flex items-center gap-3 rounded-[10px] border border-line bg-bg px-4 py-3"
                    >
                      <ExternalLink size={16} className="text-accent" /> {t.project.viewProject}
                    </a>
                  )}
                  <a
                    href={project.link_github}
                    target="_blank"
                    rel="noreferrer"
                    className="glow-card inline-flex items-center gap-3 rounded-[10px] border border-line bg-bg px-4 py-3"
                  >
                    <GithubIcon size={16} /> GitHub
                  </a>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line bg-bg/60 px-4 py-2 font-mono text-[11px] text-muted">
              <span>
                <span className="kbd">1</span>–<span className="kbd">4</span> {t.project.hintTabs}
              </span>
              <span>
                <span className="kbd">←</span> <span className="kbd">→</span> {t.project.hintProjects}
              </span>
              <span>
                <span className="kbd">Esc</span> {t.project.hintBack}
              </span>
            </div>
          </Window>
        </div>

        {/* progetto precedente / successivo */}
        <div className="mt-8 flex justify-between gap-4 font-mono text-sm">
          {projects[index - 1] ? (
            <Link to={`/project/${projects[index - 1].id}`} className="glow-card inline-flex items-center gap-2 rounded-[10px] border border-line bg-surface px-4 py-2.5 text-muted hover:text-accent">
              <ArrowLeft size={16} /> {projects[index - 1].title}
            </Link>
          ) : (
            <span />
          )}
          {projects[index + 1] && (
            <Link to={`/project/${projects[index + 1].id}`} className="glow-card inline-flex items-center gap-2 rounded-[10px] border border-line bg-surface px-4 py-2.5 text-muted hover:text-accent">
              {projects[index + 1].title} <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}

// la key rimonta la vista quando cambia progetto, così si riparte dalla scheda "Descrizione"
export default function MockupProject() {
  const { id } = useParams()
  return <ProjectView key={id} id={id} />
}
