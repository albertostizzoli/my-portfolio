import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Loader from './components/Loader'
import GridGlow from './components/ui/GridGlow'
import ScrollManager from './components/ScrollManager'
import { PreferencesProvider } from './context/PreferencesProvider'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import ProjectPage from './pages/ProjectPage'

const LOADER_DURATION_MS = 3000

export default function App() {
  const [loading, setLoading] = useState(true)

  // il loader "Benvenuto" / "Welcome" resta visibile 3 secondi, come nel vecchio sito Vue
  useEffect(() => {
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
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/project/:id" element={<ProjectPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      )}
    </PreferencesProvider>
  )
}
