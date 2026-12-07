import { t } from '../content'
import { ContactForm } from '../sections/ContactForm'
import { PageHead, PageShell } from './PageShell'

/** Contact: company details and the message form. */
export function ContactPage() {
  const c = t.contact
  return (
    <PageShell className="sub contact-page">
      <PageHead id="contact-page-title" kicker={c.kicker} title={c.title} lede={c.body} />
      <ContactForm />
    </PageShell>
  )
}
