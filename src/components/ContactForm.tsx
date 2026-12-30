import { CircleAlert, CircleCheck } from 'lucide-react'
import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { company, phoneLines } from '@/data/company'
import { serviceInterests } from '@/data/services'

/** Static copy of this form that Netlify registers. Field names must match. */
const FORM_ENDPOINT = '/contact-form.html'

const fields = [
  'name',
  'email',
  'phone',
  'service',
  'message',
  'consent',
] as const
type Field = (typeof fields)[number]
type Errors = Partial<Record<Field, string>>
type Status = 'idle' | 'sending' | 'sent' | 'failed'

function validate(data: FormData): Errors {
  const value = (field: Field) => String(data.get(field) ?? '').trim()
  const errors: Errors = {}
  if (!value('name')) errors.name = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value('email')))
    errors.email = 'Enter a valid email address, like name@company.com.'
  const digits = value('phone').replace(/\D/g, '').length
  if (!/^[+\d\s().-]+$/.test(value('phone')) || digits < 7 || digits > 15)
    errors.phone = 'Enter a phone number with its country code.'
  if (!value('service')) errors.service = 'Choose a service.'
  if (!value('message')) errors.message = 'Tell us what you need to move.'
  if (!value('consent')) errors.consent = 'Please confirm that we may call you.'
  return errors
}

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const data = new FormData(event.currentTarget)
    const found = validate(data)
    setErrors(found)
    const firstInvalid = fields.find((field) => found[field])
    if (firstInvalid) {
      form.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus()
      return
    }

    const body = new URLSearchParams()
    data.forEach((value, key) => body.append(key, String(value)))
    setStatus('sending')
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error('Submission failed')
      // Getting the untouched registration page back means nothing was stored.
      if (/\bdata-netlify\s*=/i.test(await response.text()))
        throw new Error('Form handling is unavailable')
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  function clearError(event: FormEvent<HTMLFormElement>) {
    const field = (event.target as HTMLInputElement).name as Field
    if (errors[field]) setErrors((all) => ({ ...all, [field]: undefined }))
    if (status === 'failed') setStatus('idle')
  }

  if (status === 'sent')
    return (
      <div className="form-sent" role="status">
        <CircleCheck aria-hidden="true" />
        <h3>Your message was received.</h3>
        <p>Our team has your details and will get back to you.</p>
        <button
          type="button"
          className="button button-outline"
          onClick={() => setStatus('idle')}
        >
          Send another message
        </button>
      </div>
    )

  const props = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
  })

  return (
    <form
      ref={form}
      name="contact"
      method="POST"
      action={FORM_ENDPOINT}
      className="contact-form"
      noValidate
      onSubmit={onSubmit}
      onChange={clearError}
    >
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          Leave this empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <FormField field="name" label="Full name" error={errors.name}>
        <input
          {...props('name')}
          autoComplete="name"
          maxLength={100}
          required
        />
      </FormField>
      <FormField field="email" label="Email address" error={errors.email}>
        <input
          {...props('email')}
          type="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </FormField>
      <FormField field="phone" label="Phone" error={errors.phone}>
        <input
          {...props('phone')}
          type="tel"
          autoComplete="tel"
          maxLength={30}
          required
        />
      </FormField>
      <FormField
        field="service"
        label="Service interest"
        error={errors.service}
      >
        <select {...props('service')} defaultValue="" required>
          <option value="" disabled>
            Choose a service
          </option>
          {serviceInterests.map((service) => (
            <option key={service}>{service}</option>
          ))}
        </select>
      </FormField>
      <FormField
        field="message"
        label="Your message"
        error={errors.message}
        wide
      >
        <textarea {...props('message')} rows={5} maxLength={3000} required />
      </FormField>
      <div className="field field-wide field-consent">
        <label>
          <input {...props('consent')} type="checkbox" value="yes" required />
          <span>
            I consent to the processing of data for the purpose of telephone
            contact.
          </span>
        </label>
        <FieldError field="consent" error={errors.consent} />
      </div>
      <div className="field-wide">
        <button
          type="submit"
          className="button button-primary"
          disabled={status === 'sending'}
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
      {status === 'failed' && (
        <p className="form-failed field-wide" role="alert">
          <CircleAlert aria-hidden="true" />
          <span>
            Your message was not sent. Your details are still here, so you can
            try again, email{' '}
            <a href={`mailto:${company.email}`}>{company.email}</a> or message{' '}
            <a href={phoneLines[0].href}>{phoneLines[0].display}</a> on
            WhatsApp.
          </span>
        </p>
      )}
    </form>
  )
}

type FormFieldProps = {
  field: Field
  label: string
  error?: string
  wide?: boolean
  children: ReactNode
}

function FormField({ field, label, error, wide, children }: FormFieldProps) {
  return (
    <div className={wide ? 'field field-wide' : 'field'}>
      <label htmlFor={`contact-${field}`}>{label}</label>
      {children}
      <FieldError field={field} error={error} />
    </div>
  )
}

function FieldError({ field, error }: { field: Field; error?: string }) {
  if (!error) return null
  return (
    <p className="field-error" id={`contact-${field}-error`}>
      {error}
    </p>
  )
}
