import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems, socialLinks } from '../../data/profile'
import { usePreferences } from '../../context/preferences'
import { SocialIcon } from '../ui/icons'
import Tooltip from '../ui/Tooltip'
import PrefsControls from './PrefsControls'

// Barra flottante semi-trasparente, sempre ferma in alto con 16px di spazio
export default function Navbar() {
  const { lang, t } = usePreferences()
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-30 px-3 pt-4">
      <nav className="mx-auto max-w-5xl rounded-3xl border border-line bg-surface/70 backdrop-blur-md">
        <div className="flex items-center justify-between gap-3 px-5 py-3">
          <a href="#home" className="font-mono text-sm font-bold">
            <span className="text-accent">~/</span>alberto
          </a>
          <ul className="hidden items-center gap-5 font-mono text-xs lg:flex">
            {navItems.map((n, i) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-keyshortcuts={String(i + 1)}
                  className="text-muted transition-colors duration-200 hover:text-accent"
                >
                  <span className="mr-1 text-accent">{n.index}</span>
                  {n.label[lang]}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 sm:flex">
              {socialLinks.map((s) => (
                <Tooltip key={s.href} label={s.label[lang]}>
                  <a href={s.href} aria-label={s.label[lang]} className="text-muted transition-colors hover:text-accent">
                    <SocialIcon icon={s.icon} size={18} />
                  </a>
                </Tooltip>
              ))}
            </div>
            <PrefsControls />
            <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label={t.prefs.menu} aria-expanded={open}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {open && (
          <ul className="flex flex-col gap-1 border-t border-line px-5 py-3 font-mono lg:hidden">
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block py-2 text-lg">
                  <span className="mr-2 text-accent">{n.index}</span>
                  {n.label[lang]}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  )
}
