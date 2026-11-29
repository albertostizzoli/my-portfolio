import { aboutBlocks, profileImage } from '../../data/profile'
import { usePreferences } from '../../context/preferences'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'
import DeveloperCard from './DeveloperCard'

// Sezione 01: bento grid con foto, card JSON e i due blocchi di testo
export default function About() {
  const { lang, t } = usePreferences()
  return (
    <Section id="about-me">
      <SectionTitle n="01." label={t.sections.about} />
      <div className="grid gap-4 md:grid-cols-6">
        <div className="glow-card overflow-hidden rounded-(--radius) border border-line bg-surface md:col-span-2 md:row-span-2">
          <img src={profileImage} alt="Alberto Stizzoli" className="h-full min-h-72 w-full object-cover" />
        </div>

        <DeveloperCard className="md:col-span-4" />

        {aboutBlocks[lang].map((b) => (
          <div key={b.title} className="glow-card rounded-(--radius) border border-line bg-surface p-6 md:col-span-2">
            <h3 className="text-xl font-bold">{b.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-fg/85">{b.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
