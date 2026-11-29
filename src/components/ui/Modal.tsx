import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import Tooltip from './Tooltip'

interface ModalProps {
  open: boolean
  onClose: () => void
  /** Testo nella barra del titolo della finestra (es. un percorso di file) */
  title: string
  /** Etichetta accessibile del pulsante di chiusura */
  closeLabel: string
  children: ReactNode
}

/** Durata dell'animazione di apertura/chiusura: deve coincidere con `modal-in`/`modal-out` in index.css */
const ANIMATION_MS = 180

/**
 * Finestra modale nello stile del sito, basata sull'elemento nativo <dialog>:
 * il browser gestisce il focus (che resta dentro la finestra e torna all'elemento che l'ha aperta)
 * e il livello "top layer" sopra al resto della pagina.
 * È bloccante: si chiude SOLO con la X (né con Esc né cliccando sullo sfondo).
 * Si apre e si chiude con la stessa animazione, una il contrario dell'altra.
 *
 * Nota: i `children` restano nel DOM anche a modale chiusa, così durante l'animazione di chiusura
 * il contenuto non sparisce di colpo: chi la usa deve quindi conservare il contenuto fino alla prossima apertura.
 */
export default function Modal({ open, onClose, title, closeLabel, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)

  // sincronizza lo stato React con quello del <dialog>
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open) {
      delete dialog.dataset.closing // riaperta durante la chiusura: annulla l'uscita
      if (!dialog.open) dialog.showModal()
      return
    }
    if (!dialog.open) return
    // chiusura: prima l'animazione di uscita, poi il <dialog> viene davvero chiuso
    dialog.dataset.closing = 'true'
    const timer = window.setTimeout(() => {
      dialog.close()
      delete dialog.dataset.closing
    }, ANIMATION_MS)
    return () => window.clearTimeout(timer)
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={title}
      // Esc: il browser chiederebbe di chiudere la finestra, qui lo si annulla
      onCancel={(e) => e.preventDefault()}
      // Alcuni browser (Chrome) chiudono comunque il <dialog> al secondo Esc consecutivo, senza
      // dare modo di annullarlo: se React la considera ancora aperta, la riapro.
      onClose={() => {
        if (open) ref.current?.showModal()
      }}
      className="modal m-auto max-h-[85vh] w-[min(92vw,28rem)] overflow-hidden rounded-(--radius) border border-line bg-surface p-0 text-fg shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="flex max-h-[85vh] flex-col">
        <div className="flex items-center gap-1.5 border-b border-line bg-bg/60 px-4 py-2.5">
          <span className="h-3 w-3 rounded-full bg-red-500/80" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
          <span className="h-3 w-3 rounded-full bg-accent/80" />
          <span className="ml-3 truncate font-mono text-xs text-muted">{title}</span>
          <div className="ml-auto shrink-0">
            <Tooltip label={closeLabel} align="end" showOnFocus={false}>
              <button
                type="button"
                onClick={onClose}
                aria-label={closeLabel}
                className="flex h-7 w-7 items-center justify-center rounded-md text-muted transition-colors duration-200 hover:bg-accent/10 hover:text-accent"
              >
                <X size={16} />
              </button>
            </Tooltip>
          </div>
        </div>
        <div className="overflow-y-auto">{children}</div>
      </div>
    </dialog>
  )
}
