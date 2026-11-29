import { useState } from 'react'
import { experiences, type ExperienceItem } from '../../data/experiences'
import { usePreferences } from '../../context/preferences'
import { runStateTransition } from '../../lib/viewTransition'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'
import Window from '../ui/Window'
import ExperiencePicker from './ExperiencePicker'

// Elenco puntato "+ voce" (con etichetta in grassetto facoltativa)
function ItemList({ items }: { items: ExperienceItem[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((it) => (
        <li key={it.text} className="flex gap-3 text-sm">
          <span className="font-mono text-accent">+</span>
          <span className="text-fg/85">
            {it.label && <strong className="text-fg">{it.label} </strong>}
            {it.text}
          </span>
        </li>
      ))}
    </ul>
  )
}

// Sezione 03: esperienze in stile `git log` (elenco a sinistra, dettaglio a destra)
export default function Experience() {
  const { lang, t } = usePreferences()
  const [active, setActive] = useState(0)
  const list = experiences[lang]
  const exp = list[active]
  const commitNumber = (i: number) => String(list.length - i).padStart(2, '0')
  const select = (i: number) => i !== active && runStateTransition(() => setActive(i))
  return (
    <Section id="experience">
      <SectionTitle n="03." label={t.sections.experience} />
      <div className="grid gap-8 md:grid-cols-[280px_1fr]">
        {/* schermi piccoli: una esperienza alla volta, si scorre in verticale (effetto a ruota) */}
        <ExperiencePicker list={list} active={active} onChange={setActive} />

        {/* schermi grandi: elenco verticale a sinistra con tutte le voci */}
        <div className="hidden gap-2 md:flex md:flex-col">
          {list.map((e, i) => (
            <button
              key={e.title}
              onClick={() => select(i)}
              aria-pressed={i === active}
              className={`glow-card shrink-0 rounded-(--radius) border px-4 py-3 text-left ${
                i === active ? 'border-accent bg-[color-mix(in_srgb,var(--accent)_10%,var(--surface))]' : 'border-line bg-surface text-fg/85'
              }`}
            >
              <span className="block font-mono text-[11px] text-accent">● commit {commitNumber(i)}</span>
              <span className="mt-1 block text-sm font-semibold text-fg">{e.title}</span>
              <span className="block font-mono text-xs">{e.period}</span>
            </button>
          ))}
        </div>
        <Window title={`git show ${exp.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
          <article key={active} className="exp-fade p-6 md:p-8">
            <h3 className="text-2xl font-bold">{exp.name}</h3>
            <p className="mt-1 font-mono text-sm text-accent">{exp.period}</p>
            <hr className="my-5 border-line" />
            <p className="leading-relaxed text-fg/85">{exp.intro}</p>
            {exp.listHeading && <h4 className="mt-6 font-mono text-sm font-bold text-accent">{`# ${exp.listHeading}`}</h4>}
            <ItemList items={exp.items} />
          </article>
        </Window>
      </div>
    </Section>
  )
}
