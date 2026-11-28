import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { notifyRouteRendered } from '../lib/viewTransition'

// Come il vecchio scrollBehavior di vue-router: con un hash porta alla sezione, altrimenti in cima.
// Poi avvisa la transizione di pagina che la nuova vista è pronta (useLayoutEffect: subito dopo il commit).
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    notifyRouteRendered()
  }, [pathname, hash])
  return null
}
