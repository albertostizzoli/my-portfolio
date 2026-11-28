import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { contactEmail } from '../../data/profile'
import { usePreferences } from '../../context/preferences'

interface CopyEmailButtonProps {
  className?: string
}

// Copia l'email negli appunti e mostra per 2 secondi una conferma visiva
export default function CopyEmailButton({ className = '' }: CopyEmailButtonProps) {
  const { t } = usePreferences()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail)
    } catch {
      // fallback per contesti non sicuri / browser vecchi
      const ta = document.createElement('textarea')
      ta.value = contactEmail
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2000)
  }

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <button
      onClick={copy}
      aria-live="polite"
      className={`glow-card inline-flex items-center gap-2 rounded-(--radius) border border-line bg-surface px-5 py-3 font-mono text-sm transition-all duration-200 ${
        copied ? 'border-accent text-accent' : 'text-fg'
      } ${className}`}
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
      {copied ? t.copy.copied : contactEmail}
    </button>
  )
}
