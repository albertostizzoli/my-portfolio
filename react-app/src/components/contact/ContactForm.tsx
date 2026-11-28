import { useState, type FormEvent } from 'react'
import { Check, Send } from 'lucide-react'
import { usePreferences } from '../../context/preferences'

interface FormValues {
  name: string
  email: string
  message: string
}

type FieldName = keyof FormValues

// gli errori sono solo "chiavi": il testo viene scelto al render nella lingua corrente
type FormErrors = Partial<Record<FieldName, true>>

type Status = 'idle' | 'sending' | 'success' | 'error'

const EMPTY: FormValues = { name: '', email: '', message: '' }

function validate(v: FormValues): FormErrors {
  const e: FormErrors = {}
  if (v.name.trim().length < 2) e.name = true
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = true
  if (v.message.trim().length < 10) e.message = true
  return e
}

const encode = (data: Record<string, string>) =>
  Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')

/**
 * Form di contatto per Netlify Forms (name="contact", data-netlify="true", input hidden "form-name").
 * Il form "fantasma" in index.html permette a Netlify di rilevarlo al deploy (l'app è una SPA).
 */
export default function ContactForm() {
  const { t } = usePreferences()
  const [values, setValues] = useState<FormValues>(EMPTY)
  const [botField, setBotField] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')

  const update = (field: FieldName, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (touched[field]) setErrors(validate(next))
  }
  const blur = (field: FieldName) => {
    setTouched((s) => ({ ...s, [field]: true }))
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
      setValues(EMPTY)
      setTouched({})
    } catch {
      setStatus('error')
    }
  }

  const fieldClass = (name: FieldName) =>
    `w-full rounded-[10px] border bg-bg px-4 py-3 font-mono text-sm outline-none transition-all duration-200 placeholder:text-muted/60 focus:border-accent focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_20%,transparent)] ${
      errors[name] ? 'border-danger/70' : 'border-line'
    }`

  if (status === 'success')
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-10 text-center font-mono">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Check size={28} />
        </span>
        <p className="text-lg font-bold">{t.form.successTitle}</p>
        <p className="text-sm text-muted">{t.form.successText}</p>
        <button onClick={() => setStatus('idle')} className="mt-2 text-xs text-accent underline-offset-4 hover:underline">
          {t.form.again}
        </button>
      </div>
    )

  return (
    <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} noValidate className="space-y-5 p-6 md:p-8">
      <input type="hidden" name="form-name" value="contact" />
      {/* honeypot anti-spam: invisibile agli utenti */}
      <p className="hidden">
        <label>
          Non compilare / Do not fill:{' '}
          <input name="bot-field" value={botField} onChange={(e) => setBotField(e.target.value)} tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div>
        <label htmlFor="name" className="mb-1.5 block font-mono text-xs text-muted">
          <span className="text-accent">const</span> name =
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder='"Mario Rossi"'
          value={values.name}
          onChange={(e) => update('name', e.target.value)}
          onBlur={() => blur('name')}
          aria-invalid={!!errors.name}
          className={fieldClass('name')}
        />
        {errors.name && <p className="mt-1.5 font-mono text-xs text-danger">{`// ${t.form.errors.name}`}</p>}
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block font-mono text-xs text-muted">
          <span className="text-accent">const</span> email =
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder='"mario@esempio.it"'
          value={values.email}
          onChange={(e) => update('email', e.target.value)}
          onBlur={() => blur('email')}
          aria-invalid={!!errors.email}
          className={fieldClass('email')}
        />
        {errors.email && <p className="mt-1.5 font-mono text-xs text-danger">{`// ${t.form.errors.email}`}</p>}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block font-mono text-xs text-muted">
          <span className="text-accent">const</span> message =
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder={t.form.messagePlaceholder}
          value={values.message}
          onChange={(e) => update('message', e.target.value)}
          onBlur={() => blur('message')}
          aria-invalid={!!errors.message}
          className={`${fieldClass('message')} resize-y`}
        />
        {errors.message && <p className="mt-1.5 font-mono text-xs text-danger">{`// ${t.form.errors.message}`}</p>}
      </div>

      {status === 'error' && (
        <p role="alert" className="rounded-[10px] border border-danger/40 bg-danger/10 px-4 py-3 font-mono text-xs text-danger">
          {t.form.error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex items-center gap-2 rounded-(--radius) bg-accent px-6 py-3 font-mono text-sm font-bold text-accent-fg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_24px_-4px_var(--accent)] disabled:opacity-60"
      >
        <Send size={16} />
        {status === 'sending' ? t.form.sending : 'send_message()'}
      </button>
    </form>
  )
}
