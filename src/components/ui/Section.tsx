import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  children: ReactNode
  /** Fascia leggermente diversa per alternare le sezioni, sfumata ai bordi (niente linee nette) */
  tint?: boolean
}

export default function Section({ id, children, tint = false }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 md:py-28 ${tint ? 'bg-linear-to-b from-transparent via-surface/40 to-transparent' : ''}`}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">{children}</div>
    </section>
  )
}
