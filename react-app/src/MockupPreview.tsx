import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react'
import { aboutBlocks, heroPhrases, profileImage, socialLinks } from './data/profile'
import { skills, skillFilters, type SkillType } from './data/skills'
import { experiences } from './data/experiences'
import { projects, projectFilters, type ProjectType } from './data/projects'
import { usePreferences } from './context/preferences'
import { useShortcuts } from './hooks/useShortcuts'
import { useTypewriter } from './hooks/useTypewriter'
import type { Localized } from './i18n/types'
import { ContactForm, CopyEmailButton, Footer, Navbar, Section, SectionTitle, StatusBadge, Window } from './MockupParts'

function FilterChips<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T | ''; label: Localized<string> }[]
  value: T | ''
  onChange: (v: T | '') => void
}) {
  const { lang } = usePreferences()
  return (
    <div className="mb-8 flex flex-wrap gap-2 font-mono">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          aria-pressed={value === o.value}
          className={`rounded-md border px-3 py-1.5 text-xs transition-all duration-200 ${
            value === o.value ? 'border-accent bg-accent text-accent-fg' : 'border-line text-muted hover:border-accent hover:text-fg'
          }`}
        >
          --{o.label[lang].toLowerCase()}
        </button>
      ))}
    </div>
  )
}

/* ---------- hero ---------- */
function Hero() {
  const { lang, t } = usePreferences()
  const [hello, name, job] = useTypewriter(heroPhrases[lang])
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
          <a
            href={socialLinks[1].href}
            className="glow-card inline-flex items-center gap-2 rounded-(--radius) border border-line bg-surface px-6 py-3 font-semibold"
          >
            <FileText size={18} /> {socialLinks[1].label[lang]}
          </a>
          <CopyEmailButton />
        </div>
        <p className="mt-8 hidden items-center gap-2 font-mono text-sm text-muted md:flex">
          {t.hero.hintBefore} <span className="kbd">1</span>–<span className="kbd">5</span> {t.hero.hintAfter}
        </p>
      </div>
    </section>
  )
}

/* ---------- chi sono (bento) ---------- */
function Tok({ children, c }: { children: string; c: 'key' | 'str' | 'num' | 'punct' }) {
  const color = { key: 'text-tok-key', str: 'text-accent', num: 'text-tok-num', punct: 'text-muted' }[c]
  return <span className={color}>{children}</span>
}

function About() {
  const { lang, t } = usePreferences()
  const stack = ['React', 'Vue', 'Laravel', 'FastAPI']
  return (
    <Section id="about-me">
      <SectionTitle n="01." label={t.sections.about} />
      <div className="grid gap-4 md:grid-cols-6">
        <div className="glow-card overflow-hidden rounded-(--radius) border border-line bg-surface md:col-span-2 md:row-span-2">
          <img src={profileImage} alt="Alberto Stizzoli" className="h-full min-h-72 w-full object-cover" />
        </div>

        <Window title="~/alberto/developer.json" className="md:col-span-4">
          <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6">
            <span className="text-muted">$ cat developer.json{'\n'}</span>
            <Tok c="punct">{'{\n'}</Tok>
            {'  '}<Tok c="key">"name"</Tok><Tok c="punct">: </Tok><Tok c="str">"Alberto Stizzoli"</Tok><Tok c="punct">{',\n'}</Tok>
            {'  '}<Tok c="key">"role"</Tok><Tok c="punct">: </Tok><Tok c="str">"Web Developer"</Tok><Tok c="punct">{',\n'}</Tok>
            {'  '}<Tok c="key">"status"</Tok><Tok c="punct">: </Tok><Tok c="str">"available for work"</Tok><Tok c="punct">{',\n'}</Tok>
            {'  '}<Tok c="key">"stack"</Tok><Tok c="punct">: [</Tok>
            {stack.map((s, i) => (
              <span key={s}>
                <Tok c="str">{`"${s}"`}</Tok>
                {i < stack.length - 1 && <Tok c="punct">, </Tok>}
              </span>
            ))}
            <Tok c="punct">{'],\n'}</Tok>
            {'  '}<Tok c="key">"counts"</Tok><Tok c="punct">{': { '}</Tok>
            <Tok c="key">"skills"</Tok><Tok c="punct">: </Tok><Tok c="num">{String(skills.length)}</Tok><Tok c="punct">, </Tok>
            <Tok c="key">"experiences"</Tok><Tok c="punct">: </Tok><Tok c="num">{String(experiences[lang].length)}</Tok><Tok c="punct">, </Tok>
            <Tok c="key">"projects"</Tok><Tok c="punct">: </Tok><Tok c="num">{String(projects.length)}</Tok>
            <Tok c="punct">{' }\n'}</Tok>
            <Tok c="punct">{'}'}</Tok>
            <span className="caret ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent" />
          </pre>
        </Window>

        {aboutBlocks[lang].map((b) => (
          <div key={b.title} className="glow-card rounded-(--radius) border border-line bg-surface p-6 md:col-span-2">
            <h3 className="text-xl font-bold">{b.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{b.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ---------- competenze ---------- */
function Skills() {
  const { t } = usePreferences()
  const [filter, setFilter] = useState<SkillType | ''>('')
  const list = useMemo(() => skills.filter((s) => !filter || s.type === filter), [filter])
  return (
    <Section id="skills" tint>
      <SectionTitle n="02." label={t.sections.skills} />
      <FilterChips options={skillFilters} value={filter} onChange={setFilter} />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {list.map((s) => (
          <div key={s.name} className="glow-card flex flex-col items-center gap-3 rounded-(--radius) border border-line bg-bg p-5 hover:-translate-y-1">
            <img src={s.icon} alt={s.name} className="h-12 w-12 object-contain" />
            <span className="text-sm font-semibold">{s.name}</span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted">{s.type}</span>
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ---------- esperienze (stile git log) ---------- */
function Experience() {
  const { lang, t } = usePreferences()
  const [active, setActive] = useState(0)
  const list = experiences[lang]
  const exp = list[active]
  return (
    <Section id="experience">
      <SectionTitle n="03." label={t.sections.experience} />
      <div className="grid gap-8 md:grid-cols-[280px_1fr]">
        <div className="flex gap-2 overflow-x-auto md:flex-col">
          {list.map((e, i) => (
            <button
              key={e.title}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`glow-card shrink-0 rounded-(--radius) border px-4 py-3 text-left ${
                i === active ? 'border-accent bg-accent/10' : 'border-line bg-surface text-muted'
              }`}
            >
              <span className="block font-mono text-[11px] text-accent">● commit {String(list.length - i).padStart(2, '0')}</span>
              <span className="mt-1 block text-sm font-semibold text-fg">{e.title}</span>
              <span className="block font-mono text-xs">{e.period}</span>
            </button>
          ))}
        </div>
        <Window title={`git show ${exp.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
          <article className="p-6 md:p-8">
            <h3 className="text-2xl font-bold">{exp.name}</h3>
            <p className="mt-1 font-mono text-sm text-accent">{exp.period}</p>
            <hr className="my-5 border-line" />
            <p className="leading-relaxed text-muted">{exp.intro}</p>
            {exp.listHeading && <h4 className="mt-6 font-mono text-sm font-bold text-accent">{`# ${exp.listHeading}`}</h4>}
            <ul className="mt-4 space-y-3">
              {exp.items.map((it) => (
                <li key={it.text} className="flex gap-3 text-sm">
                  <span className="font-mono text-accent">+</span>
                  <span className="text-muted">
                    {it.label && <strong className="text-fg">{it.label} </strong>}
                    {it.text}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </Window>
      </div>
    </Section>
  )
}

/* ---------- progetti (bento) ---------- */
function Projects() {
  const { t } = usePreferences()
  const [filter, setFilter] = useState<ProjectType | ''>('')
  const list = useMemo(() => projects.filter((p) => !filter || p.type === filter), [filter])
  return (
    <Section id="projects" tint>
      <SectionTitle n="04." label={t.sections.projects} />
      <FilterChips options={projectFilters} value={filter} onChange={setFilter} />
      <div className="grid auto-rows-55 gap-4 md:grid-cols-3">
        {list.map((p, i) => (
          <Link
            key={p.id}
            to={`/project/${p.id}`}
            className={`glow-card group relative overflow-hidden rounded-(--radius) border border-line bg-surface ${
              i % 7 === 0 ? 'md:col-span-2 md:row-span-2' : ''
            } ${i % 7 === 4 ? 'md:col-span-2' : ''}`}
          >
            <img
              src={p.image}
              alt={p.title}
              className="absolute inset-0 h-full w-full object-cover opacity-(--media-img-opacity) transition-all duration-500 group-hover:scale-105 group-hover:opacity-(--media-img-opacity-hover)"
            />
            <div className="absolute inset-0 bg-linear-to-t from-(--scrim-from) via-(--scrim-via) to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-5 text-(--media-fg)">
              <span className="font-mono text-xs text-(--media-accent)">
                #{String(p.id).padStart(2, '0')} · {p.type}
              </span>
              <h3 className="mt-1 flex items-center gap-2 text-xl font-bold">
                {p.title}
                <ArrowUpRight size={18} className="text-(--media-accent) opacity-0 transition-all duration-200 group-hover:opacity-100" />
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.skills.map((s) => (
                  <span key={s} className="rounded-md border border-(--media-chip-border) bg-(--media-chip-bg) px-2 py-0.5 font-mono text-[10px]">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  )
}

/* ---------- contatti ---------- */
function Contact() {
  const { lang, t } = usePreferences()
  return (
    <Section id="contact">
      <SectionTitle n="05." label={t.sections.contact} />
      <div className="grid gap-4 md:grid-cols-5">
        <div className="glow-card flex flex-col justify-between gap-8 rounded-(--radius) border border-line bg-surface p-6 md:col-span-2 md:p-8">
          <div>
            <StatusBadge />
            <h3 className="mt-6 text-2xl font-bold">{t.contact.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{t.contact.body}</p>
          </div>
          <div className="space-y-3">
            <CopyEmailButton className="w-full justify-center" />
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  className="glow-card flex-1 rounded-[10px] border border-line bg-bg py-2.5 text-center font-mono text-xs text-muted hover:text-accent"
                >
                  {s.label[lang]}
                </a>
              ))}
            </div>
          </div>
        </div>
        <Window title="~/contact/new_message.ts" className="md:col-span-3">
          <ContactForm />
        </Window>
      </div>
    </Section>
  )
}

/* ---------- pagina mockup (Home) ---------- */
export default function MockupPreview() {
  const { lang } = usePreferences()
  const jump = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  useShortcuts({
    '1': jump('about-me'),
    '2': jump('skills'),
    '3': jump('experience'),
    '4': jump('projects'),
    '5': jump('contact'),
  })
  return (
    <div className="min-h-screen bg-bg font-body text-fg">
      <Navbar />
      <main>
        {/* key={lang}: al cambio lingua la digitazione dell'hero riparte da capo */}
        <Hero key={lang} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
