import { useCallback, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Loader from './components/Loader'
import GridGlow from './components/ui/GridGlow'
import ScrollManager from './components/ScrollManager'
import { PreferencesProvider } from './context/PreferencesProvider'
import { projects } from './data/projects'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import ProjectPage from './pages/ProjectPage'

// Rotte che esistono davvero: la home e /project/:id con un id presente tra i progetti
function isKnownRoute(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return true
  const match = path.match(/^\/project\/([^/]+)$/)
  return match !== null && projects.some((p) => String(p.id) === match[1])
}

// Letto una sola volta all'avvio: il loader serve solo se si apre una pagina che esiste
const SHOW_LOADER = isKnownRoute(window.location.pathname)

export default function App() {
  const [loading, setLoading] = useState(SHOW_LOADER)

  // il loader "Benvenuto" / "Welcome" si chiude da solo a fine animazione (circa 3 secondi).
  // Se l'indirizzo non esiste (404) si salta: la pagina compare subito con una dissolvenza graduale.
  const done = useCallback(() => setLoading(false), [])

  return (
    <PreferencesProvider>
      {loading ? (
        <Loader onDone={done} />
      ) : (
        <BrowserRouter>
          <GridGlow />
          <ScrollManager />
          <div className={SHOW_LOADER ? undefined : 'page-fade-in'}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/project/:id" element={<ProjectPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
        </BrowserRouter>
      )}
    </PreferencesProvider>
  )
}
