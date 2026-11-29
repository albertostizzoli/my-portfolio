import type { ReactNode } from 'react'

interface TooltipProps {
  /** Testo mostrato nel tooltip */
  label: string
  children: ReactNode
  /** Allineamento rispetto all'elemento: `end` evita di uscire dallo schermo vicino al bordo destro */
  align?: 'center' | 'end'
  /** Se vero il tooltip non viene mostrato (es. mentre il menu collegato è già aperto) */
  disabled?: boolean
  /**
   * Se vero (default) il tooltip compare anche quando l'elemento riceve il focus da tastiera (:focus-visible).
   * Va messo a `false` quando il focus viene dato dal browser senza che l'utente lo abbia chiesto
   * (es. il pulsante di chiusura di una modale, su cui il browser sposta il focus all'apertura).
   */
  showOnFocus?: boolean
}

const ALIGN: Record<NonNullable<TooltipProps['align']>, string> = {
  center: 'left-1/2 -translate-x-1/2',
  end: 'right-0',
}

/**
 * Tooltip nello stile del sito (sostituisce l'attributo `title`, non stilizzabile).
 * Compare al passaggio del mouse (con un breve ritardo) e alla navigazione con tastiera.
 * È solo visivo: l'elemento avvolto deve avere già un `aria-label` o un testo accessibile.
 */
export default function Tooltip({ label, children, align = 'center', disabled = false, showOnFocus = true }: TooltipProps) {
  return (
    <span className="group relative inline-flex">
      {children}
      {!disabled && (
        <span
          aria-hidden="true"
          className={`pointer-events-none invisible absolute top-full z-50 mt-2 w-max max-w-64 rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-xs leading-snug text-fg opacity-0 shadow-lg transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-hover:delay-300 ${showOnFocus ? 'group-has-focus-visible:visible group-has-focus-visible:opacity-100' : ''} ${ALIGN[align]}`}
        >
          {label}
        </span>
      )}
    </span>
  )
}
