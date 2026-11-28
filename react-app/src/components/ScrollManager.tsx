import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Come il vecchio scrollBehavior di vue-router: con un hash porta alla sezione, altrimenti in cima
export default function ScrollManager() {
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
