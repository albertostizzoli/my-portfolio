import { useCallback, useEffect, useRef } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import type { Experience } from '../../data/experiences'
import { usePreferences } from '../../context/preferences'

type ExperiencePickerProps = {
  list: Experience[]
  active: number
  onChange: (index: number) => void
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Rotella / trackpad: una sequenza di eventi ravvicinati (anche l'inerzia del trackpad) è un unico gesto,
// e ogni gesto sposta di UNA sola card. Un nuovo gesto inizia dopo una pausa di questa durata.
const WHEEL_GESTURE_GAP_MS = 90

/**
 * Selettore verticale per schermi piccoli: si vede una sola esperienza alla volta e si scorre
 * dall'alto in basso; due frecce sui bordi indicano che c'è altro e permettono di cambiare con un tocco.
 * Ogni scorrimento si aggancia alla card successiva
 * e aggiorna l'esperienza mostrata sotto. Durante lo scorrimento le card che escono sfumano,
 * si rimpiccioliscono e si sfocano ("a ruota"). Con "riduci movimento" l'effetto è disattivato.
 */
export default function ExperiencePicker({ list, active, onChange }: ExperiencePickerProps) {
  const { t } = usePreferences()
  const box = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLDivElement | null)[]>([])
  const activeRef = useRef(active)
  const target = useRef(active) // card verso cui si sta andando (anche durante uno scorrimento animato)
  const lastWheel = useRef(0)
  const frame = useRef(0)
  const settle = useRef<number | undefined>(undefined)

  useEffect(() => {
    activeRef.current = active
  })

  // effetto a ruota, applicato direttamente al DOM (niente re-render a ogni frame di scroll)
  const animate = useCallback(() => {
    const el = box.current
    if (!el || !el.clientHeight) return
    const h = el.clientHeight
    const reduced = prefersReducedMotion()
    cards.current.forEach((card, i) => {
      if (!card) return
      if (reduced) {
        card.style.cssText = ''
        return
      }
      const d = Math.min(Math.abs((i * h - el.scrollTop) / h), 1) // 0 = al centro, 1 = fuori
      card.style.opacity = String(1 - d * 0.85)
      card.style.transform = `scale(${1 - d * 0.12})`
      card.style.filter = d > 0.02 ? `blur(${(d * 2.5).toFixed(2)}px)` : 'none'
    })
  }, [])

  // a scorrimento finito, l'esperienza selezionata è quella su cui la card si è agganciata
  const commit = useCallback(() => {
    const el = box.current
    if (!el || !el.clientHeight) return
    const index = Math.min(list.length - 1, Math.max(0, Math.round(el.scrollTop / el.clientHeight)))
    target.current = index
    if (index !== activeRef.current) onChange(index)
  }, [list.length, onChange])

  useEffect(() => {
    const el = box.current
    if (!el) return
    const onScroll = () => {
      cancelAnimationFrame(frame.current)
      frame.current = requestAnimationFrame(animate)
      // `scrollend` non esiste in tutti i browser: in alternativa si aspetta che lo scroll si fermi
      window.clearTimeout(settle.current)
      settle.current = window.setTimeout(commit, 120)
    }
    // mouse e trackpad: una card per gesto. Agli estremi si lascia scorrere la pagina.
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
      const next = Math.min(list.length - 1, Math.max(0, target.current + Math.sign(e.deltaY)))
      if (next === target.current) return
      e.preventDefault()
      const now = performance.now()
      const newGesture = now - lastWheel.current > WHEEL_GESTURE_GAP_MS
      lastWheel.current = now
      if (!newGesture) return
      target.current = next
      el.scrollTo({ top: next * el.clientHeight, behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('scrollend', commit)
    el.addEventListener('wheel', onWheel, { passive: false })
    animate()
    return () => {
      el.removeEventListener('scroll', onScroll)
      el.removeEventListener('scrollend', commit)
      el.removeEventListener('wheel', onWheel)
      cancelAnimationFrame(frame.current)
      window.clearTimeout(settle.current)
    }
  }, [animate, commit, list.length])

  const goTo = (index: number) => {
    const el = box.current
    if (!el) return
    target.current = index
    el.scrollTo({ top: index * el.clientHeight, behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
  }

  const arrowClass =
    'pointer-events-auto absolute left-1/2 flex h-7 w-12 -translate-x-1/2 items-center justify-center text-accent transition-opacity duration-200'

  return (
    <div className="relative md:hidden">
      <div
        ref={box}
        tabIndex={0}
        role="group"
        aria-label={t.sections.experience}
        className="h-36 snap-y snap-mandatory overflow-y-auto rounded-(--radius) outline-none scrollbar-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-scrollbar]:hidden"
      >
        {list.map((e, i) => (
          <div key={e.title} className="h-full snap-start snap-always">
            <div
              ref={(node) => {
                cards.current[i] = node
              }}
              className="flex h-full flex-col justify-center rounded-(--radius) border border-accent bg-[color-mix(in_srgb,var(--accent)_10%,var(--surface))] px-5 py-4 text-center will-change-[transform,opacity,filter]"
            >
              <span className="block font-mono text-xs text-accent">
                ● commit {String(list.length - i).padStart(2, '0')} · {i + 1}/{list.length}
              </span>
              <span className="mt-1.5 block truncate text-lg font-semibold text-fg">{e.title}</span>
              <span className="mt-0.5 block truncate font-mono text-sm text-fg/85">{e.period}</span>
            </div>
          </div>
        ))}
      </div>

      {/* frecce: indicano che c'è altro da scorrere e cambiano card con un tocco; non intercettano lo scorrimento */}
      <div className="pointer-events-none absolute inset-0">
        <button
          type="button"
          onClick={() => goTo(active - 1)}
          aria-label={t.experience.prev}
          tabIndex={active === 0 ? -1 : 0}
          className={`${arrowClass} top-0.5 ${active === 0 ? 'invisible opacity-0' : 'opacity-100'}`}
        >
          <ChevronUp size={20} className="nudge-up" />
        </button>
        <button
          type="button"
          onClick={() => goTo(active + 1)}
          aria-label={t.experience.next}
          tabIndex={active === list.length - 1 ? -1 : 0}
          className={`${arrowClass} bottom-0.5 ${active === list.length - 1 ? 'invisible opacity-0' : 'opacity-100'}`}
        >
          <ChevronDown size={20} className="nudge-down" />
        </button>
      </div>
    </div>
  )
}
