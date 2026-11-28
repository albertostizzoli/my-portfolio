import { useEffect, useState } from 'react'

/**
 * Effetto "macchina da scrivere": digita una frase alla volta, un carattere ogni `speed` ms.
 * Per ricominciare quando cambiano le frasi (es. cambio lingua) rimonta il componente con una `key`.
 */
export function useTypewriter(phrases: readonly string[], speed = 80): string[] {
  const [typed, setTyped] = useState<string[]>(() => phrases.map(() => ''))
  useEffect(() => {
    let phrase = 0
    let char = 0
    const id = setInterval(() => {
      if (char < phrases[phrase].length) {
        const p = phrase
        const c = char
        setTyped((prev) => prev.map((t, i) => (i === p ? phrases[p].slice(0, c + 1) : t)))
        char++
      } else {
        phrase++
        char = 0
        if (phrase >= phrases.length) clearInterval(id)
      }
    }, speed)
    return () => clearInterval(id)
  }, [phrases, speed])
  return typed
}
