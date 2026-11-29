import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Loader from './components/Loader'
import GridGlow from './components/ui/GridGlow'
import ScrollManager from './components/ScrollManager'
import { PreferencesProvider } from './context/PreferencesProvider'
import { projects } from './data/projects'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import ProjectPage from './pages/ProjectPage'

const LOADER_DURATION_MS = 3000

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

  // il loader "Benvenuto" / "Welcome" resta visibile 3 secondi, come nel vecchio sito Vue.
  // Se l'indirizzo non esiste (404) si salta: la pagina compare subito con una dissolvenza graduale.
  useEffect(() => {
    if (!SHOW_LOADER) return
    const id = setTimeout(() => setLoading(false), LOADER_DURATION_MS)
    return () => clearTimeout(id)
  }, [])

  return (
    <PreferencesProvider>
      {loading ? (
        <Loader />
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
