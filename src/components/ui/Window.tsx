import type { ReactNode } from 'react'

interface WindowProps {
  /** Testo della barra del titolo (es. un percorso di file) */
  title: string
  children: ReactNode
  className?: string
}

// Finestra stile terminale / editor, con i tre pallini nella barra del titolo
export default function Window({ title, children, className = '' }: WindowProps) {
  return (
    <div className={`glow-card overflow-hidden rounded-(--radius) border border-line bg-surface ${className}`}>
      <div className="flex items-center gap-2 border-b border-line bg-bg/60 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-red-500/80" />
        <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
        <span className="h-3 w-3 rounded-full bg-accent/80" />
        <span className="ml-3 truncate font-mono text-xs text-muted">{title}</span>
      </div>
      {children}
    </div>
  )
}
