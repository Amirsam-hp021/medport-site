import type { ReactNode } from 'react'
import { navHref, site, t } from '../content'
import { Icon, type IconName } from '../components/Icons'
import { Specs, type SpecList } from '../components/Specs'

/** Every story section: full-height block with the text card; the 3D sits behind on the fixed canvas. */
function Section({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`sec${className ? ` ${className}` : ''}`} aria-labelledby={`${id}-title`}>
      {children}
    </section>
  )
}

function Story({ id, title, body, specs }: { id: string; title: string; body: string; specs: SpecList }) {
  return (
    <Section id={id}>
      <div className="copy">
        <h2 id={`${id}-title`}>{title}</h2>
        <p className="body">{body}</p>
        <Specs items={specs} />
      </div>
    </Section>
  )
}

export function Hero() {
  const h = t.hero
  return (
    <Section id="top" className="hero">
      <div className="copy">
        <h1 id="top-title" className="wordmark">
          {h.wordmark}
          <sup>®</sup>
        </h1>
        <p className="pill">{h.pill}</p>
        <p className="lede">{h.lede}</p>
        <div className="actions">
          <a className="btn btn-solid" href={h.primary.href}>
            {h.primary.label}
          </a>
          <a className="btn btn-line" href={navHref(h.secondary.href)}>
            {h.secondary.label}
          </a>
        </div>
        <p className="rx">{h.note}</p>
      </div>
      <div className="cue" aria-hidden="true">
        {h.cue}
        <span />
      </div>
    </Section>
  )
}

export const Inside = () => <Story id="inside" {...t.inside} />
export const VialStory = () => <Story id="vial" {...t.vial} />
export const Company = () => <Story id="company" {...t.company} />

export function Handling() {
  const c = t.handling
  return (
    <Section id="handling">
      <div className="copy">
        <h2 id="handling-title">{c.title}</h2>
        <ul className="care">
          {c.items.map((item) => (
            <li key={item.value}>
              <span className="care-value">
                <Icon name={item.icon as IconName} />
                {item.value}
              </span>
              <span className="care-text">{item.text}</span>
            </li>
          ))}
        </ul>
        <p className="note">{c.note}</p>
      </div>
    </Section>
  )
}

export function Contact() {
  const c = t.contact
  return (
    <Section id="contact">
      <div className="copy contact">
        <div>
          <h2 id="contact-title">{c.title}</h2>
          <p className="body">{c.body}</p>
        </div>
        <address>
          {site.company}
          {site.address.map((line) => (
            <span key={line}>
              <br />
              {line}
            </span>
          ))}
          <br />
          <span className="sr-only">{c.phoneLabel}: </span>
          <a href={site.phone.href}>{site.phone.display}</a>
          <br />
          <span className="sr-only">{c.emailLabel}: </span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </address>
        <div className="actions">
          <a className="btn btn-solid" href={navHref('contact/')}>
            {c.write}
          </a>
        </div>
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <p>{t.footer.rx}</p>
      <p>{t.footer.copyright(site.year, site.company)}</p>
    </footer>
  )
}
