import { t } from '../content'
import { MedicalTabs } from '../sections/Info'
import { PageHead, PageShell } from './PageShell'

/** Medical information: indications, dosing, onset, clinical data and safety, one tab at a time. */
export function MedicalPage() {
  const i = t.info
  return (
    <PageShell className="sub medical">
      <PageHead id="medical-title" kicker={i.kicker} title={i.title} lede={i.lede} />
      <MedicalTabs />
    </PageShell>
  )
}
