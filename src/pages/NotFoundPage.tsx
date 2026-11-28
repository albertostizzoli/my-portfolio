import { useLocation } from 'react-router-dom'
import { usePreferences } from '../context/preferences'
import PrefsControls from '../components/layout/PrefsControls'
import SmoothLink from '../components/ui/SmoothLink'

// Pagina 404: rotta sconosciuta oppure /project/:id con id inesistente
export default function NotFoundPage() {
  const { t } = usePreferences()
  const { pathname } = useLocation()
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg px-5 text-center font-mono text-fg">
      <div className="absolute right-5 top-5">
        <PrefsControls />
      </div>
      <p className="text-7xl font-bold text-accent">404</p>
      <p className="text-lg font-bold">{t.notFound.title}</p>
      <p className="max-w-full break-all text-sm text-muted">$ cd {pathname}: No such file or directory</p>
      <SmoothLink to="/" className="mt-2 rounded-(--radius) bg-accent px-5 py-2.5 font-bold text-accent-fg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_24px_-4px_var(--accent)]">
        {t.notFound.home}
      </SmoothLink>
    </div>
  )
}
