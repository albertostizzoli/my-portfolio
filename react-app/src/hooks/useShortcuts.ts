import { useEffect, useRef } from 'react'

/** Scorciatoie da tastiera globali, disattivate mentre si scrive in un campo (tranne Esc). */
export function useShortcuts(handlers: Record<string, () => void>) {
  const ref = useRef(handlers)
  useEffect(() => {
    ref.current = handlers
  })
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null
      const typing = !!el && (['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName) || el.isContentEditable)
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (typing && e.key !== 'Escape') return
      const fn = ref.current[e.key]
      if (fn) {
        e.preventDefault()
        fn()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
}
