import { ArrowRight, FileText } from 'lucide-react'
import { heroPhrases, socialLinks } from '../../data/profile'
import { usePreferences } from '../../context/preferences'
import { useTypewriter } from '../../hooks/useTypewriter'
import CopyEmailButton from '../ui/CopyEmailButton'
import StatusBadge from '../ui/StatusBadge'

// Nota: HomePage monta l'Hero con key={lang}, così al cambio lingua la digitazione riparte da capo
export default function Hero() {
  const { lang, t } = usePreferences()
  const [hello, name, job] = useTypewriter(heroPhrases[lang])
  const cv = socialLinks.find((s) => s.icon === 'cv')
  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] items-center overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--bg)_75%)]" />
      <div className="relative mx-auto w-full max-w-6xl px-5 md:px-8">
        <StatusBadge />
        <p className="mt-8 font-mono text-sm text-muted md:text-base">
          <span className="text-accent">visitor@portfolio</span>:<span className="text-info">~</span>$ whoami
        </p>
        <p className="mt-3 font-mono text-lg text-accent">
          {'//'} {hello}&nbsp;
        </p>
        <h1 className="mt-1 text-5xl font-bold leading-none tracking-tight md:text-8xl">{name}&nbsp;</h1>
        <p className="mt-6 font-mono text-xl text-muted md:text-2xl">
          <span className="text-accent">{'>'}</span> {job}
          <span className="caret ml-1 inline-block h-[1em] w-[0.5em] translate-y-[0.15em] bg-accent" />
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-(--radius) bg-accent px-6 py-3 font-semibold text-accent-fg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_24px_-4px_var(--accent)]"
          >
            {t.hero.cta} <ArrowRight size={18} />
          </a>
          {cv && (
            <a href={cv.href} className="glow-card inline-flex items-center gap-2 rounded-(--radius) border border-line bg-surface px-6 py-3 font-semibold">
              <FileText size={18} /> {cv.label[lang]}
            </a>
          )}
          <CopyEmailButton />
        </div>
        <p className="mt-8 hidden items-center gap-2 font-mono text-sm text-muted md:flex">
          {t.hero.hintBefore} <span className="kbd">1</span>–<span className="kbd">5</span> {t.hero.hintAfter}
        </p>
      </div>
    </section>
  )
}
