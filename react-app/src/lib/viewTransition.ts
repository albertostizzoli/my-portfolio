import { flushSync } from 'react-dom'

// Dissolvenza (View Transitions API) tra pagine e tra stati dell'interfaccia.
// La transizione parte quando si chiede di navigare e termina quando la nuova pagina è stata
// disegnata (la segnala ScrollManager con `notifyRouteRendered`), così non si vede mai una pagina a metà.

const TIMEOUT_MS = 1000 // sicurezza: se la segnalazione non arriva, la transizione si chiude comunque

let finish: (() => void) | null = null

export function runNavigationTransition(go: () => void) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || typeof document.startViewTransition !== 'function') {
    go() // nessun supporto, o "riduci movimento": navigazione istantanea
    return
  }
  document.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        const timer = window.setTimeout(done, TIMEOUT_MS)
        function done() {
          window.clearTimeout(timer)
          finish = null
          resolve()
        }
        finish = done
        go()
      }),
  )
}

/** Da chiamare appena la nuova pagina è nel DOM (e lo scroll è a posto). */
export function notifyRouteRendered() {
  finish?.()
}

/**
 * Applica un cambio di stato React (es. scegliere un'altra esperienza) con la stessa dissolvenza.
 * Senza supporto del browser, o con "riduci movimento", il cambio è istantaneo.
 */
export function runStateTransition(update: () => void) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || typeof document.startViewTransition !== 'function') {
    update()
    return
  }
  document.startViewTransition(() => flushSync(update))
}
