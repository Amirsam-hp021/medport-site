import { pageHref, site, t } from '../content'
import { PageShell } from './PageShell'

/** About Esteline: company story, facts, quality, offer, and a contact call to action. */
export function AboutPage() {
  const a = t.about
  const contact = pageHref('contact')

  return (
    <PageShell className="about">
        <section className="about-hero" aria-labelledby="about-title">
          <p className="kicker">{a.kicker}</p>
          <h1 id="about-title" className="wordmark">
            {a.title}
          </h1>
          <p className="lede">{a.lede}</p>
          <div className="actions">
            <a className="btn btn-solid" href={contact}>
              {a.cta.order}
            </a>
            <a className="btn btn-line" href={`${pageHref('home')}#products`}>
              {a.cta.products}
            </a>
          </div>
        </section>

        <section className="about-facts" aria-label={a.kicker}>
          <ul className="fact-grid">
            {a.facts.map((f) => (
              <li key={f.label}>
                <b>{f.value}</b>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="about-body">
          {a.sections.map((sec) => (
            <article key={sec.title} className="about-card">
              <h2>{sec.title}</h2>
              {sec.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </article>
          ))}
          <article className="about-card about-offer">
            <h2>{a.offerTitle}</h2>
            <ul className="points">
              {a.offer.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </article>
        </section>

        <section className="about-cta" aria-labelledby="about-cta-title">
          <div className="about-cta-inner">
            <div>
              <h2 id="about-cta-title">{a.cta.title}</h2>
              <p>{a.cta.text}</p>
              <div className="actions">
                <a className="btn btn-solid" href={contact}>
                  {a.cta.order}
                </a>
              </div>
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
              <span className="sr-only">{t.contact.phoneLabel}: </span>
              <a href={site.phone.href}>{site.phone.display}</a>
              <br />
              <span className="sr-only">{t.contact.emailLabel}: </span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </address>
          </div>
        </section>
    </PageShell>
  )
}
