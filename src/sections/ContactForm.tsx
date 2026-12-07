import { useState, type FormEvent } from 'react'
import { locale, site, t } from '../content'

type Status = 'idle' | 'sending' | 'sent' | 'mail' | 'error'

/**
 * Contact form. Sends JSON to `site.form.endpoint` (Formspree, Web3Forms, …).
 * Without an endpoint it opens the visitor's mail app with the message filled in.
 */
export function ContactForm() {
  const f = t.form
  const [status, setStatus] = useState<Status>('idle')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (data.website) return // honeypot: bots fill every field

    const lines = [
      `${f.name}: ${data.name}`,
      `${f.org}: ${data.org || '—'}`,
      `${f.email}: ${data.email}`,
      `${f.phone}: ${data.phone || '—'}`,
      '',
      data.message,
    ]

    if (!site.form.endpoint) {
      const href = `mailto:${site.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(lines.join('\n'))}`
      window.location.href = href
      setStatus('mail')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(site.form.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...(site.form.accessKey ? { access_key: site.form.accessKey } : {}),
          subject: `${f.subject} (${locale.toUpperCase()})`,
          name: data.name,
          organization: data.org,
          email: data.email,
          phone: data.phone,
          message: data.message,
          language: locale,
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="form-block" id="write">
      <div className="form-inner">
        <div className="form-intro">
          <h2 id="write-title">{f.title}</h2>
          <p>{f.body}</p>
          <address className="form-address">
            {site.company}
            {site.address.map((line) => (
              <span key={line}>
                <br />
                {line}
              </span>
            ))}
            <br />
            <span className="sr-only">{t.contact.phoneLabel}: </span>
            <a href={site.phone.href}>{site.phone.display}</a>
            <br />
            <span className="sr-only">{t.contact.emailLabel}: </span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </address>
        </div>
        <form className="contact-form" onSubmit={onSubmit} aria-labelledby="write-title">
          <div className="field">
            <label htmlFor="cf-name">
              {f.name} <abbr title={f.required}>*</abbr>
            </label>
            <input id="cf-name" name="name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="cf-org">{f.org}</label>
            <input id="cf-org" name="org" autoComplete="organization" />
          </div>
          <div className="field">
            <label htmlFor="cf-email">
              {f.email} <abbr title={f.required}>*</abbr>
            </label>
            <input id="cf-email" name="email" type="email" autoComplete="email" inputMode="email" required />
          </div>
          <div className="field">
            <label htmlFor="cf-phone">{f.phone}</label>
            <input id="cf-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" />
          </div>
          <div className="field field-wide">
            <label htmlFor="cf-message">
              {f.message} <abbr title={f.required}>*</abbr>
            </label>
            <textarea id="cf-message" name="message" rows={5} required />
          </div>
          {/* Honeypot, hidden from people and screen readers. */}
          <div className="hp" aria-hidden="true">
            <label htmlFor="cf-website">Website</label>
            <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <label className="consent field-wide">
            <input type="checkbox" name="consent" required />
            <span>{f.consent}</span>
          </label>
          <div className="form-actions field-wide">
            <button className="btn btn-solid" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? f.sending : f.submit}
            </button>
            <p className="form-status" role="status" aria-live="polite">
              {status === 'sent' && f.sent}
              {status === 'mail' && f.mailOpened}
              {status === 'error' && (
                <>
                  {f.error} <a href={`mailto:${site.email}`}>{site.email}</a>.
                </>
              )}
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
