import { usePreferences } from '../context/preferences'

// Loader iniziale "Benvenuto" in stile Dark Tech.
// Dura ~3s come nel vecchio sito: la durata è gestita da chi lo monta (App).
export default function Loader() {
  const { t } = usePreferences()
  return (
    <div
      role="status"
      aria-label={t.loader.loading}
      className="loader-root fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-bg px-5"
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
