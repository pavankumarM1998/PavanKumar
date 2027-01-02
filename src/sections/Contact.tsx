import { Check, Copy, Download, Mail, Send } from 'lucide-react'
import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { GitHubIcon, LinkedInIcon } from '../components/icons'
import { Reveal, Section } from '../components/ui'
import { contact, profile } from '../config/profile'
import { href } from '../lib/router'

type Field = 'name' | 'email' | 'message'
type Values = Record<Field, string>
type State = 'idle' | 'sending' | 'sent' | 'opened' | 'failed'

const order: Field[] = ['name', 'email', 'message']

function validate(values: Values) {
  const errors: Partial<Values> = {}
  if (values.name.trim().length < 2) errors.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'Enter an email address, such as name@company.com.'
  if (values.message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.'
  return errors
}

function ContactForm() {
  const form = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState<Values>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Partial<Values>>({})
  const [state, setState] = useState<State>('idle')

  const change = (field: Field, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (errors[field]) setErrors({ ...errors, [field]: validate(next)[field] })
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = order.find((field) => found[field])
    if (first) {
      setState('idle')
      form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus()
      return
    }
    if (!contact.endpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${values.name.trim()}`)
      const body = encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`)
      location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setState('opened')
      return
    }
    setState('sending')
    try {
      const response = await fetch(contact.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(values) })
      if (!response.ok) throw new Error(String(response.status))
      setValues({ name: '', email: '', message: '' })
      setState('sent')
    } catch {
      setState('failed')
    }
  }

  const control = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    required: true,
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
    className: 'field',
  })
  const wrap = (field: Field, label: string, input: ReactNode) => (
    <div>
      <label htmlFor={`contact-${field}`} className="mb-2 block text-sm font-medium">{label}</label>
      {input}
      {errors[field] && <p id={`contact-${field}-error`} className="mt-2 text-sm text-[#fda4af]">{errors[field]}</p>}
    </div>
  )

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid min-w-0 gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {wrap('name', 'Your name', <input type="text" autoComplete="name" maxLength={80} {...control('name')} onChange={(e) => change('name', e.target.value)} />)}
        {wrap('email', 'Your email', <input type="email" autoComplete="email" maxLength={120} {...control('email')} onChange={(e) => change('email', e.target.value)} />)}
      </div>
      {wrap('message', 'Message', <textarea rows={5} maxLength={1500} {...control('message')} onChange={(e) => change('message', e.target.value)} />)}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" disabled={state === 'sending'} className="btn btn-primary disabled:opacity-60">
          <Send size={18} aria-hidden="true" />{contact.endpoint ? (state === 'sending' ? 'Sending…' : 'Send message') : 'Write in my email app'}
        </button>
        {!contact.endpoint && <p className="max-w-xs text-sm text-muted">This opens your email app with the message filled in. You send it from there.</p>}
      </div>
      <div role="status" className="empty:hidden">
        {state === 'sent' && <p className="rounded-xl border border-[#34d399]/50 bg-[#34d399]/10 p-4">Your message was sent. I will reply by email.</p>}
        {state === 'opened' && <p className="rounded-xl border border-cyan/50 bg-cyan/10 p-4">Your email app should be open now. If it is not, write to <a href={`mailto:${profile.email}`} className="break-all underline">{profile.email}</a>.</p>}
      </div>
      {state === 'failed' && <p role="alert" className="rounded-xl border border-[#fb7185]/60 bg-[#fb7185]/10 p-4">The message was not sent. Please try again, or write to <a href={`mailto:${profile.email}`} className="break-all underline">{profile.email}</a>.</p>}
    </form>
  )
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      location.href = `mailto:${profile.email}`
    }
  }
  const row = 'flex min-h-14 items-center gap-4 rounded-xl border border-line bg-ink/40 px-4 py-3 transition-colors hover:border-cyan'
  return (
    <Section id="contact" nav="contact" title="Let's Build Something Intelligent." intro="Tell me about a role, a data problem or an idea. Email and LinkedIn both reach me.">
      <Reveal>
        <div className="glass grid grid-cols-1 gap-10 p-6 backdrop-blur-md md:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="grid min-w-0 content-start gap-3">
            <div className="flex gap-2">
              <a href={`mailto:${profile.email}`} className={`${row} min-w-0 flex-1`}><Mail size={20} aria-hidden="true" className="shrink-0 text-cyan" /><span className="min-w-0 [overflow-wrap:anywhere]">{profile.email}</span></a>
              <button type="button" onClick={copy} aria-label={copied ? 'Email address copied' : 'Copy email address'} className="grid w-14 shrink-0 place-items-center rounded-xl border border-line bg-ink/40 hover:border-cyan">{copied ? <Check size={18} className="text-[#34d399]" /> : <Copy size={18} />}</button>
            </div>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={row}><span className="text-cyan"><LinkedInIcon /></span>LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={row}><span className="text-cyan"><GitHubIcon /></span>GitHub</a>
            <a href={href(profile.resume)} download className={row}><Download size={20} aria-hidden="true" className="text-cyan" />Download Resume</a>
          </div>
          <ContactForm />
        </div>
      </Reveal>
    </Section>
  )
}
