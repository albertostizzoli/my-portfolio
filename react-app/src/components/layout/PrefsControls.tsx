import { Moon, Sun } from 'lucide-react'
import { usePreferences } from '../../context/preferences'
import Tooltip from '../ui/Tooltip'
import LanguageMenu from './LanguageMenu'

// Menu lingua + toggle Dark / Light
export default function PrefsControls() {
  const { theme, toggleTheme, t } = usePreferences()
  const label = theme === 'dark' ? t.prefs.toLight : t.prefs.toDark
  return (
    <div className="flex items-center gap-2">
      <LanguageMenu />
      <Tooltip label={label} align="end">
        <button
          onClick={toggleTheme}
          aria-label={label}
          className="glow-card flex h-8 w-8 items-center justify-center rounded-lg border border-line text-muted hover:text-accent"
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </Tooltip>
    </div>
  )
}
