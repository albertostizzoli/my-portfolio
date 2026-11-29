import { ExternalLink } from 'lucide-react'
import type { Project } from '../../data/projects'
import { projectTabs, type TabId } from '../../data/projectTabs'
import { usePreferences } from '../../context/preferences'
import { GithubIcon } from '../ui/icons'
import Window from '../ui/Window'

interface ProjectEditorProps {
  project: Project
  slug: string
  active: TabId
  onChange: (tab: TabId) => void
}

// Finestra "editor" con le 4 schede del progetto: descrizione, tecnologie, tipo, link
export default function ProjectEditor({ project, slug, active, onChange }: ProjectEditorProps) {
  const { lang, t } = usePreferences()
  const activeFile = projectTabs.find((tab) => tab.id === active)?.file

  return (
    <Window title={`${slug}/${activeFile}`} className="flex flex-col">
      <div role="tablist" className="flex overflow-x-auto border-b border-line bg-bg/60 font-mono text-xs">
        {projectTabs.map((tab, i) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={active === tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex-1 border-r border-line px-3 py-3 text-center transition-colors duration-200 max-sm:last:border-r-0 sm:flex-none sm:px-4 ${
              active === tab.id ? 'border-b-2 border-b-accent bg-surface text-fg' : 'text-muted hover:text-fg'
            }`}
          >
            <span className="mr-2 hidden text-muted sm:inline">{i + 1}</span>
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
  )
}
