import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react'
import { clinicalData, dosingData, t } from '../content'
import { Specs } from '../components/Specs'
import { STRENGTH_COLORS } from '../three/constants'

const TOPICS = ['indications', 'dosing', 'onset', 'clinical', 'safety'] as const
type Topic = (typeof TOPICS)[number]
const PANELS: Record<Topic, () => JSX.Element> = {
  indications: Indications,
  dosing: Dosing,
  onset: Onset,
  clinical: Clinical,
  safety: Safety,
}
const fromHash = (): Topic => {
  const h = window.location.hash.slice(1)
  return (TOPICS as readonly string[]).includes(h) ? (h as Topic) : 'indications'
}

/**
 * Medical information for healthcare professionals, one topic at a time behind a tab bar.
 * The URL hash names the open topic (medical/#clinical), so links and the back button work.
 */
export function MedicalTabs() {
  const i = t.info
  const [topic, setTopic] = useState<Topic>(fromHash)
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onHash = () => setTopic(fromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const open = (next: Topic, focus = false) => {
    setTopic(next)
    history.replaceState(null, '', `#${next}`)
    if (focus) document.getElementById(`tab-${next}`)?.focus()
    // Bring the tab bar to the top if the reader had scrolled into a long topic.
    const top = bar.current?.getBoundingClientRect().top ?? 0
    if (top < 0) bar.current?.scrollIntoView({ block: 'start' })
  }

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const k = TOPICS.indexOf(topic)
    const next = { ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0, End: TOPICS.length - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    open(TOPICS[(next + TOPICS.length) % TOPICS.length], true)
  }

  // Keep the selected tab visible when the strip scrolls sideways (phones).
  useEffect(() => {
    const tab = document.getElementById(`tab-${topic}`)
    const list = tab?.parentElement
    if (!tab || !list) return
    list.scrollLeft = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2
  }, [topic])

  const Panel = PANELS[topic]
  const k = TOPICS.indexOf(topic)
  const nextTopic = TOPICS[k + 1]

  return (
    <div className="info" id="medical">
      <div className="info-inner">
        <div className="tabs" ref={bar}>
          <div className="tab-list" role="tablist" aria-label={i.tabsLabel} onKeyDown={onKey}>
            {TOPICS.map((id, n) => (
              <button
                key={id}
                id={`tab-${id}`}
                type="button"
                role="tab"
                aria-selected={id === topic}
                aria-controls="topic-panel"
                tabIndex={id === topic ? 0 : -1}
                onClick={() => open(id)}
              >
                {i.tabs[n]}
              </button>
            ))}
          </div>
        </div>
        <div id="topic-panel" role="tabpanel" aria-labelledby={`tab-${topic}`} className="tab-panel" key={topic}>
          <Panel />
        </div>
        {nextTopic && (
          <div className="tab-next">
            <button type="button" className="btn btn-line" onClick={() => open(nextTopic)}>
              {i.tabs[k + 1]} <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="info-sec" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  )
}

const pct = (n: number, digits = 0) =>
  `${n.toLocaleString(document.documentElement.lang || 'en', { minimumFractionDigits: digits, maximumFractionDigits: 2 })}%`

function Indications() {
  const c = t.info.indications
  return (
    <Block id="indications" title={c.title}>
      <p className="info-lede">{c.body}</p>
      <div className="ind-grid">
        {c.groups.map((g) => (
          <div key={g.title} className="ind-card">
            <h3>{g.title}</h3>
            <ul>
              {g.items.map((item) => {
                const [head, tail] = item.split(/:\s|՝\s?/)
                return (
                  <li key={item}>
                    <b>{head}</b>
                    {tail && <span>{tail}</span>}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="mechanism">
        <h3>{c.mechanismTitle}</h3>
        <p>{c.mechanism}</p>
      </div>
    </Block>
  )
}

function Dosing() {
  const c = t.info.dosing
  const num = (n: number) => n.toLocaleString(document.documentElement.lang || 'en')
  return (
    <Block id="dosing" title={c.title}>
      <p className="info-lede">{c.body}</p>
      <div className="table-wrap">
        <table className="data-table dose-table">
          <thead>
            <tr>
              {c.cols.map((col) => (
                <th key={col} scope="col">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dosingData.map((row) => (
              <tr key={row.strength}>
                <th scope="row">
                  <span className="dot" style={{ '--c': STRENGTH_COLORS[row.strength].soft } as CSSProperties} />
                  Medport® {row.strength}
                </th>
                <td>
                  {num(row.solvent)} {c.ml}
                </td>
                <td>
                  <b>{row.conc}</b> {c.per}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Block>
  )
}

function Onset() {
  const c = t.info.onset
  return (
    <Block id="onset" title={c.title}>
      <p className="info-lede">{c.body}</p>
      <ol className="timeline">
        {c.steps.map((s) => (
          <li key={s.when}>
            <span className="when">{s.when}</span>
            <span className="what">{s.text}</span>
          </li>
        ))}
      </ol>
    </Block>
  )
}

function Clinical() {
  const c = t.info.clinical
  const p3 = c.phase3
  const max = 100
  return (
    <Block id="clinical" title={c.title}>
      <p className="info-lede">{c.body}</p>

      <div className="study">
        <h3>{p3.title}</h3>
        <p>{p3.text}</p>
        <Specs items={p3.facts} />

        <div className="study-grid">
          <figure className="chart">
            <figcaption>{p3.chartTitle}</figcaption>
            <div className="legend" aria-hidden="true">
              <span className="sw sw-a" />
              {p3.legend[0]}
              <span className="sw sw-b" />
              {p3.legend[1]}
            </div>
            <table className="bars">
              <thead className="sr-only">
                <tr>
                  <th scope="col">{p3.day}</th>
                  <th scope="col">{p3.legend[0]}</th>
                  <th scope="col">{p3.legend[1]}</th>
                </tr>
              </thead>
              <tbody>
                {clinicalData.days.map((day, i) => (
                  <tr key={day}>
                    <th scope="row">
                      {p3.day} {day}
                    </th>
                    {[clinicalData.medport[i], clinicalData.dysport[i]].map((v, j) => (
                      <td key={j} className={j === 0 ? 'bar-a' : 'bar-b'}>
                        <span className="bar" style={{ width: `${(v / max) * 100}%` }} />
                        <span className="val">{pct(v)}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>

          <div className="table-wrap">
            <table className="data-table ae-table">
              <caption>{p3.safetyTitle}</caption>
              <thead>
                <tr>
                  {p3.safetyCols.map((col) => (
                    <th key={col} scope="col">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p3.safetyRows.map((name, i) => (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    <td>{pct(clinicalData.adverse[i][0], 2)}</td>
                    <td>{pct(clinicalData.adverse[i][1], 2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={3}>
                    {p3.pValue} = {clinicalData.pValue}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
        <p className="conclusion">{p3.conclusion}</p>
      </div>

      <div className="study-pair">
        <div className="study">
          <h3>{c.phase12.title}</h3>
          <p>{c.phase12.text}</p>
          <ul className="points">
            {c.phase12.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
        <div className="study">
          <h3>{c.preclinical.title}</h3>
          <p>{c.preclinical.text}</p>
        </div>
      </div>
    </Block>
  )
}

function Safety() {
  const c = t.info.safety
  return (
    <Block id="safety" title={c.title}>
      <div className="safety-grid">
        <div className="study warn">
          <h3>{c.contraTitle}</h3>
          <ul className="points">
            {c.contra.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="study">
          <h3>{c.populationsTitle}</h3>
          <dl className="pops">
            {c.populations.map((p) => (
              <div key={p.title}>
                <dt>{p.title}</dt>
                <dd>{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <p className="note">{c.note}</p>
    </Block>
  )
}
