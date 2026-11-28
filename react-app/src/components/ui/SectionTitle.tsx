interface SectionTitleProps {
  /** Numero della sezione, es. "01." */
  n: string
  label: string
}

// Titolo sezione con prefisso stile commento di codice: // 01. Chi sono
export default function SectionTitle({ n, label }: SectionTitleProps) {
  return (
    <div className="mb-10 flex items-center gap-3 font-mono">
      <span className="text-muted">{'//'}</span>
      <span className="text-accent">{n}</span>
      <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{label}</h2>
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}
