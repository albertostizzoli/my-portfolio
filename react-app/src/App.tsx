import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Loader from './components/Loader'
import { PreferencesProvider } from './context/PreferencesProvider'
import MockupPreview from './MockupPreview'
import MockupProject from './MockupProject'

// Come il vecchio scrollBehavior di vue-router: hash -> sezione, altrimenti in cima
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView())
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])
  return null
}

// Rotte temporanee del mockup: nel resto della Fase 3 diventano le 2 pagine definitive
export default function App() {
  const [loading, setLoading] = useState(true)

  // il loader resta visibile 3 secondi, come nel vecchio sito Vue
  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 3000)
    return () => clearTimeout(id)
  }, [])

  return (
    <PreferencesProvider>
      {loading ? (
        <Loader />
      ) : (
        <BrowserRouter>
          <ScrollManager />
          <Routes>
            <Route path="/" element={<MockupPreview />} />
            <Route path="/project/:id" element={<MockupProject />} />
          </Routes>
        </BrowserRouter>
      )}
    </PreferencesProvider>
  )
}
