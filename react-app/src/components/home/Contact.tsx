import { socialLinks } from '../../data/profile'
import { usePreferences } from '../../context/preferences'
import ContactForm from '../contact/ContactForm'
import CopyEmailButton from '../ui/CopyEmailButton'
import Section from '../ui/Section'
import SectionTitle from '../ui/SectionTitle'
import StatusBadge from '../ui/StatusBadge'
import Window from '../ui/Window'

// Sezione 05: contatti (card di presentazione + form Netlify)
export default function Contact() {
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
