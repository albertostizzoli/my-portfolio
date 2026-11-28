import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  children: ReactNode
  /** Sfondo leggermente diverso per alternare le sezioni */
  tint?: boolean
}

export default function Section({ id, children, tint = false }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 md:py-28 ${tint ? 'bg-surface/40' : ''}`}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">{children}</div>
    </section>
  )
}
