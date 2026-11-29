import { useEffect, useRef } from 'react'

/**
 * Sfondo fisso: griglia di linee con punti agli incroci, più un bagliore (alone + linee
 * e punti in colore accento) che segue il puntatore. Tutto il disegno è in CSS (vedi `.grid-bg`
 * in index.css): qui si aggiornano solo due variabili con la posizione del mouse,
 * senza re-render di React. Non intercetta click e sta dietro a tutto il contenuto.
 */
export default function GridGlow() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    let x = 0
    let y = 0

    const apply = () => {
      raf = 0
      el.style.setProperty('--mx', `${x}px`)
      el.style.setProperty('--my', `${y}px`)
      el.dataset.active = 'true'
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return // il bagliore segue solo mouse e penna, non il dito
      x = e.clientX
      y = e.clientY
      if (!raf) raf = requestAnimationFrame(apply)
    }
    // quando il puntatore esce dalla finestra il bagliore si spegne
    const onLeave = () => {
      el.dataset.active = 'false'
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <div ref={ref} aria-hidden="true" className="grid-bg" data-active="false" />
}
