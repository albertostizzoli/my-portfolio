import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Check, Copy, FileText, Menu, Send, X } from 'lucide-react'
import { contactEmail, navItems, socialLinks, type SocialLink } from './data/profile'

/* ---------- icone brand (lucide v1 non le include più) ---------- */
export function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}
export function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}
export function SocialIcon({ icon, size }: { icon: SocialLink['icon']; size?: number }) {
  if (icon === 'github') return <GithubIcon size={size} />
  if (icon === 'linkedin') return <LinkedinIcon size={size} />
  return <FileText size={size} />
}

/* ---------- scorciatoie da tastiera ---------- */
export function useShortcuts(handlers: Record<string, () => void>) {
  const ref = useRef(handlers)
  ref.current = handlers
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

/* ---------- titolo sezione stile codice ---------- */
export function SectionTitle({ n, label }: { n: string; label: string }) {
  return (
    <div className="mb-10 flex items-center gap-3 font-mono">
      <span className="text-muted">{'//'}</span>
      <span className="text-accent">{n}</span>
      <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{label}</h2>
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}

export function Section({ id, children, tint = false }: { id: string; children: ReactNode; tint?: boolean }) {
  return (
    <section id={id} className={`scroll-mt-20 py-20 md:py-28 ${tint ? 'bg-surface/40' : ''}`}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">{children}</div>
    </section>
  )
}

/* ---------- finestra terminale / editor ---------- */
export function Window({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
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

/* ---------- badge di stato ---------- */
export function StatusBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
      </span>
      available for work
    </span>
  )
}

/* ---------- copia email con feedback ---------- */
export function CopyEmailButton({ className = '' }: { className?: string }) {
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
      {copied ? 'copiato negli appunti!' : contactEmail}
    </button>
  )
}

/* ---------- navbar ---------- */
export function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-30 px-3">
      <nav className="mx-auto mt-4 max-w-5xl rounded-3xl border border-line bg-surface/70 backdrop-blur-md">
        <div className="flex items-center justify-between px-5 py-3">
          <a href="#home" className="flex items-center gap-2 font-mono text-sm font-bold">
            <span>
              <span className="text-accent">~/</span>alberto
            </span>
          </a>
          <ul className="hidden items-center gap-6 font-mono text-xs md:flex">
            {navItems.map((n, i) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  title={`Scorciatoia da tastiera: premi ${i + 1}`}
                  aria-keyshortcuts={String(i + 1)}
                  className="text-muted transition-colors duration-200 hover:text-accent"
                >
                  <span className="mr-1 text-accent">{n.index}</span>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden items-center gap-3 md:flex">
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} className="text-muted transition-colors hover:text-accent">
                <SocialIcon icon={s.icon} size={18} />
              </a>
            ))}
          </div>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {open && (
          <ul className="flex flex-col gap-1 border-t border-line px-5 py-3 font-mono md:hidden">
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block py-2 text-lg">
                  <span className="mr-2 text-accent">{n.index}</span>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  )
}

/* ---------- footer ---------- */
export function Footer() {
  return (
    <footer className="border-t border-line py-14 text-center">
      <ul className="mb-6 flex justify-center gap-4">
        {socialLinks.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              aria-label={s.label}
              className="glow-card flex h-12 w-12 items-center justify-center rounded-full border border-line text-muted hover:text-accent"
            >
              <SocialIcon icon={s.icon} size={20} />
            </a>
          </li>
        ))}
      </ul>
      <p className="font-mono text-sm text-muted">
        <span className="text-accent">©</span>
        {new Date().getFullYear()} Alberto Stizzoli
      </p>
    </footer>
  )
}

/* ---------- form di contatto (Netlify Forms) ---------- */
interface FormValues {
  name: string
  email: string
  message: string
}
type FormErrors = Partial<Record<keyof FormValues, string>>

function validate(v: FormValues): FormErrors {
  const e: FormErrors = {}
  if (v.name.trim().length < 2) e.name = 'Inserisci il tuo nome (almeno 2 caratteri).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Inserisci un indirizzo email valido.'
  if (v.message.trim().length < 10) e.message = 'Il messaggio deve avere almeno 10 caratteri.'
  return e
}

const encode = (data: Record<string, string>) =>
  Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')

export function ContactForm() {
  const [values, setValues] = useState<FormValues>({ name: '', email: '', message: '' })
  const [botField, setBotField] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const update = (field: keyof FormValues, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (touched[field]) setErrors(validate(next))
  }
  const blur = (field: keyof FormValues) => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors(validate(values))
  }

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const found = validate(values)
    setErrors(found)
    setTouched({ name: true, email: true, message: true })
    if (Object.keys(found).length > 0) return

    setStatus('sending')
    try {
      if (import.meta.env.DEV) {
        // in sviluppo Netlify non c'è: simulo l'invio per poter vedere l'interfaccia
        await new Promise((r) => setTimeout(r, 700))
      } else {
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encode({ 'form-name': 'contact', 'bot-field': botField, ...values }),
        })
        if (!res.ok) throw new Error(String(res.status))
      }
      setStatus('success')
      setValues({ name: '', email: '', message: '' })
      setTouched({})
    } catch {
      setStatus('error')
    }
  }

  const field = (name: keyof FormValues) =>
    `w-full rounded-[10px] border bg-bg px-4 py-3 font-mono text-sm outline-none transition-all duration-200 placeholder:text-muted/60 focus:border-accent focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_20%,transparent)] ${
      errors[name] ? 'border-red-500/70' : 'border-line'
    }`

  if (status === 'success')
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-10 text-center font-mono">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Check size={28} />
        </span>
        <p className="text-lg font-bold">Messaggio inviato!</p>
        <p className="text-sm text-muted">$ exit 0 — grazie, ti risponderò il prima possibile.</p>
        <button onClick={() => setStatus('idle')} className="mt-2 text-xs text-accent underline-offset-4 hover:underline">
          invia un altro messaggio
        </button>
      </div>
    )

  return (
    <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} noValidate className="space-y-5 p-6 md:p-8">
      <input type="hidden" name="form-name" value="contact" />
      {/* honeypot anti-spam: invisibile agli utenti */}
      <p className="hidden">
        <label>
          Non compilare: <input name="bot-field" value={botField} onChange={(e) => setBotField(e.target.value)} tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div>
        <label htmlFor="name" className="mb-1.5 block font-mono text-xs text-muted">
          <span className="text-accent">const</span> name =
        </label>
        <input id="name" name="name" type="text" autoComplete="name" placeholder='"Mario Rossi"' value={values.name} onChange={(e) => update('name', e.target.value)} onBlur={() => blur('name')} aria-invalid={!!errors.name} className={field('name')} />
        {errors.name && <p className="mt-1.5 font-mono text-xs text-red-400">{`// ${errors.name}`}</p>}
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block font-mono text-xs text-muted">
          <span className="text-accent">const</span> email =
        </label>
        <input id="email" name="email" type="email" autoComplete="email" placeholder='"mario@esempio.it"' value={values.email} onChange={(e) => update('email', e.target.value)} onBlur={() => blur('email')} aria-invalid={!!errors.email} className={field('email')} />
        {errors.email && <p className="mt-1.5 font-mono text-xs text-red-400">{`// ${errors.email}`}</p>}
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block font-mono text-xs text-muted">
          <span className="text-accent">const</span> message =
        </label>
        <textarea id="message" name="message" rows={5} placeholder='"Ciao Alberto, ti scrivo per..."' value={values.message} onChange={(e) => update('message', e.target.value)} onBlur={() => blur('message')} aria-invalid={!!errors.message} className={`${field('message')} resize-y`} />
        {errors.message && <p className="mt-1.5 font-mono text-xs text-red-400">{`// ${errors.message}`}</p>}
      </div>

      {status === 'error' && (
        <p role="alert" className="rounded-[10px] border border-red-500/40 bg-red-500/10 px-4 py-3 font-mono text-xs text-red-300">
          Errore durante l'invio. Riprova tra poco o scrivimi direttamente via email.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex items-center gap-2 rounded-(--radius) bg-accent px-6 py-3 font-mono text-sm font-bold text-accent-fg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_24px_-4px_var(--accent)] disabled:opacity-60"
      >
        <Send size={16} />
        {status === 'sending' ? 'invio in corso...' : 'send_message()'}
      </button>
    </form>
  )
}
