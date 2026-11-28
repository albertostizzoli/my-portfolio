import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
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

// Rotte temporanee del mockup: in Fase 3 diventano le 2 pagine definitive
export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<MockupPreview />} />
        <Route path="/project/:id" element={<MockupProject />} />
      </Routes>
    </BrowserRouter>
  )
}
