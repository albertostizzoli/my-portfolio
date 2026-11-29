import { socialLinks } from '../../data/profile'
import { usePreferences } from '../../context/preferences'
import { SocialIcon } from '../ui/icons'
import Tooltip from '../ui/Tooltip'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const { lang } = usePreferences()
  return (
    <footer className="bg-linear-to-b from-bg/30 to-bg/95 py-14 text-center">
      <ul className="mb-6 flex justify-center gap-4">
        {socialLinks.map((s) => (
          <li key={s.href}>
            <Tooltip label={s.label[lang]}>
              <a
                href={s.href}
                aria-label={s.label[lang]}
                className="glow-card flex h-12 w-12 items-center justify-center rounded-full border border-line text-muted hover:text-accent"
              >
                <SocialIcon icon={s.icon} size={20} />
              </a>
            </Tooltip>
          </li>
        ))}
      </ul>
      <p className="font-mono text-sm text-fg/85">
        <span className="text-accent">©</span>
        {CURRENT_YEAR} Alberto Stizzoli
      </p>
    </footer>
  )
}
