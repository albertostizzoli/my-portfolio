import { useEffect, useState } from 'react'
import { usePreferences } from '../context/preferences'

// Loader iniziale "Benvenuto" in stile Dark Tech.
// La sequenza parte solo quando il font è pronto (così testo e barra non si sfasano) e il loader
// chiama `onDone` quando la sua animazione di uscita è finita. Un timer di sicurezza evita che resti
// bloccato (es. con "riduci animazioni", dove le animazioni non girano).
const FALLBACK_MS = 5000
const REDUCED_MS = 1200

export default function Loader({ onDone }: { onDone: () => void }) {
  const { t } = usePreferences()
  const [run, setRun] = useState(false)

  useEffect(() => {
    let alive = true
    const start = () => alive && requestAnimationFrame(() => alive && setRun(true))
    // se i font non si caricano entro 1,5 s si parte comunque
    const fontsReady = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))])
    fontsReady.then(start)
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    if (!run) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = setTimeout(onDone, reduced ? REDUCED_MS : FALLBACK_MS)
    return () => clearTimeout(id)
  }, [run, onDone])

  return (
    <div
      role="status"
      aria-label={t.loader.loading}
      onAnimationEnd={(e) => e.animationName === 'loader-out' && onDone()}
      className={`${run ? 'loader-run' : ''} loader-root fixed inset-0 z-100 flex flex-col items-center justify-center gap-8 bg-bg px-5`}
    >
      <svg viewBox="0 0 400 90" className="w-full max-w-md" aria-hidden="true">
        <text
          className="loader-text"
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="'Space Grotesk', sans-serif"
          fontWeight="700"
          fontSize="64"
        >
          {t.loader.welcome}
        </text>
      </svg>

      <div className="w-full max-w-xs font-mono text-xs text-muted">
        <p>
          <span className="text-accent">$</span> npm run portfolio
          <span className="caret ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-accent" />
        </p>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-line">
          <div className="loader-bar h-full w-full rounded-full bg-accent" />
        </div>
      </div>
    </div>
  )
}
