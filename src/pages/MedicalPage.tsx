import { locale } from '../content'
import { GUIDE_PDF, GUIDES } from '../guide'
import { MedicalTabs } from '../sections/Info'
import { PageShell } from './PageShell'

/** Medical information: the clinical guide for physicians, with a download of the PDF edition. */
export function MedicalPage() {
  const g = GUIDES[locale]
  return (
    <PageShell className="sub medical">
      <section className="page-head" aria-labelledby="medical-title">
        <p className="kicker">{g.kicker}</p>
        <h1 id="medical-title">
          Medport<sup>®</sup> · {g.title}
        </h1>
        <p className="lede">{g.lede}</p>
        <div className="actions">
          <a className="btn btn-solid" href={`${import.meta.env.BASE_URL}${GUIDE_PDF[locale]}`} download>
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14" />
            </svg>
            {g.download}
          </a>
          <span className="edition">{g.edition}</span>
        </div>
      </section>
      <MedicalTabs />
    </PageShell>
  )
}
