import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { notifyRouteRendered } from '../lib/viewTransition'

// Posizione di scroll di ogni voce della cronologia, tenuta solo in memoria: serve al tasto
// indietro/avanti del browser. Dopo un ricaricamento la memoria è vuota e la pagina riparte dall'alto.
const positions = new Map<string, number>()

/**
 * Gestisce lo scroll ad ogni cambio di posizione e avvisa la transizione di pagina
 * che la nuova vista è pronta (useLayoutEffect: subito dopo il commit).
 *
 * - tasto indietro/avanti del browser tornando da un'altra pagina: ripristina la posizione di prima
 * - link con `#` verso un'altra pagina (es. "Indietro" → /#projects): salto istantaneo alla sezione,
 *   così non si vede la pagina scorrere dall'inizio
 * - link con `#` nella stessa pagina (es. il menu): scroll morbido fino alla sezione
 * - tutti gli altri casi: in cima
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const currentKey = useRef(key)
  const currentPath = useRef<string | null>(null)

  // memorizza la posizione della voce di cronologia corrente mentre si scorre
  useEffect(() => {
    const onScroll = () => positions.set(currentKey.current, window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useLayoutEffect(() => {
    currentKey.current = key
    const samePage = currentPath.current === pathname
    currentPath.current = pathname

    const saved = navigationType === 'POP' && !samePage ? positions.get(key) : undefined
    if (saved !== undefined) {
      window.scrollTo({ top: saved, behavior: 'instant' })
    } else if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: samePage ? 'smooth' : 'instant' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    notifyRouteRendered()
  }, [key, pathname, hash, navigationType])

  return null
}
