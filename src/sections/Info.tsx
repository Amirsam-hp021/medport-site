import { Fragment, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { locale } from '../content'
import { AREAS, GUIDES, REFERENCES, type Evidence } from '../guide'

/**
 * Medical information: the "Aesthetic medicine" clinical guide (src/guide.ts), one tab at a time.
 * The URL hash names the open tab (medical/#dosing) or a treatment area (medical/#area-05),
 * so links and the back button work.
 */

const g = GUIDES[locale]
const TOPICS = ['overview', 'prepare', 'areas', 'dosing', 'safety'] as const
type Topic = (typeof TOPICS)[number]
interface View {
  topic: Topic
  area: number
}

const img = (name: string) => `${import.meta.env.BASE_URL}guide/${name}.jpg`
const num = (i: number) => String(i + 1).padStart(2, '0')

function fromHash(): View {
  const h = window.location.hash.slice(1)
  const m = /^area-(\d\d)$/.exec(h)
  if (m) return { topic: 'areas', area: Math.min(Math.max(+m[1] - 1, 0), AREAS.length - 1) }
  return { topic: (TOPICS as readonly string[]).includes(h) ? (h as Topic) : 'overview', area: 0 }
}

/** Renders **bold** runs inside a sentence. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : <Fragment key={i}>{part}</Fragment>))}
    </>
  )
}

function Badge({ level }: { level: Evidence }) {
  return <span className={`evidence ev-${level}`}>{g.evidence[level]}</span>
}

export function MedicalTabs() {
  const [view, setView] = useState<View>(fromHash)
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onHash = () => setView(fromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Keep the selected tab visible when the strip scrolls sideways (phones).
  useEffect(() => {
    const tab = document.getElementById(`tab-${view.topic}`)
    const list = tab?.parentElement
    if (tab && list) list.scrollLeft = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2
  }, [view.topic])

  const go = (next: View, focusTab = false) => {
    setView(next)
    history.replaceState(null, '', next.topic === 'areas' ? `#area-${num(next.area)}` : `#${next.topic}`)
    if (focusTab) document.getElementById(`tab-${next.topic}`)?.focus()
    // Bring the tab bar to the top if the reader had scrolled into a long topic.
    if ((bar.current?.getBoundingClientRect().top ?? 0) < 0) bar.current?.scrollIntoView({ block: 'start' })
  }
  const openArea = (area: number) => go({ topic: 'areas', area })

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const k = TOPICS.indexOf(view.topic)
    const next = { ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0, End: TOPICS.length - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    go({ topic: TOPICS[(next + TOPICS.length) % TOPICS.length], area: view.area }, true)
  }

  return (
    <div className="info" id="medical">
      <div className="info-inner">
        <div className="tabs" ref={bar}>
          <div className="tab-list" role="tablist" aria-label={g.title} onKeyDown={onKey}>
            {TOPICS.map((id, n) => (
              <button
                key={id}
                id={`tab-${id}`}
                type="button"
                role="tab"
                aria-selected={id === view.topic}
                aria-controls="topic-panel"
                tabIndex={id === view.topic ? 0 : -1}
                onClick={() => go({ topic: id, area: view.area })}
              >
                {g.tabs[n]}
              </button>
            ))}
          </div>
        </div>
        <div id="topic-panel" role="tabpanel" aria-labelledby={`tab-${view.topic}`} className="tab-panel" key={view.topic}>
          {view.topic === 'overview' && <Overview openArea={openArea} />}
          {view.topic === 'prepare' && <Prepare />}
          {view.topic === 'areas' && <Areas area={view.area} openArea={openArea} />}
          {view.topic === 'dosing' && <Dosing openArea={openArea} />}
          {view.topic === 'safety' && <Safety />}
        </div>
      </div>
    </div>
  )
}

function Overview({ openArea }: { openArea: (i: number) => void }) {
  const o = g.overview
  return (
    <section className="info-sec" aria-labelledby="ov-title">
      <h2 id="ov-title">{o.title}</h2>
      <div className="ov-intro">
        {o.text.map((p) => (
          <p key={p} className="info-lede">
            {p}
          </p>
        ))}
      </div>
      <div className="legend-row" aria-label={o.legendTitle}>
        {(['registered', 'approved', 'trials', 'limited'] as const).map((l) => (
          <Badge key={l} level={l} />
        ))}
      </div>

      <div className="muscle-map">
        <figure>
          <img src={img('muscles')} alt="" width={825} height={904} loading="lazy" decoding="async" />
        </figure>
        <div>
          <h3>{o.musclesTitle}</h3>
          <ol className="muscle-list">
            {o.muscles.map(([name, effect], i) => (
              <li key={name}>
                <span className="mnum" aria-hidden="true">
                  {i + 1}
                </span>
                <span>
                  <b>{name}</b>
                  <span>{effect}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <h3 className="index-title">{o.inGuide}</h3>
      <ul className="area-index">
        {g.areas.map((a, i) => (
          <li key={a.title}>
            <button type="button" onClick={() => openArea(i)}>
              <img src={img(AREAS[i].img)} alt="" loading="lazy" decoding="async" />
              <span className="ai-num">{num(i)}</span>
              <span className="ai-title">{a.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Prepare() {
  const p = g.prep
  return (
    <section className="info-sec" aria-labelledby="prep-title">
      <h2 id="prep-title">{p.title}</h2>
      <div className="prep-grid">
        <div>
          <h3>{p.reconTitle}</h3>
          <ul className="vial-cards">
            {p.vials.map((v) => (
              <li key={v.units} className={`vc-${v.units}`}>
                <b>{v.units}</b>
                <span className="vc-sub">{p.perVial}</span>
                <span>{v.nacl}</span>
                <span className="vc-conc">{v.conc}</span>
                <span>{v.ten}</span>
              </li>
            ))}
          </ul>
          <p className="note">{p.reconNote}</p>
        </div>
        <div className="study">
          <h3>{p.stepsTitle}</h3>
          <ol className="steps-num">
            {p.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      </div>

      <h3 className="sub-title">{p.timeTitle}</h3>
      <ol className="timeline">
        {p.time.map(([when, what]) => (
          <li key={when}>
            <span className="when">{when}</span>
            <span className="what">{what}</span>
          </li>
        ))}
      </ol>
      <p className="note">{p.timeNote}</p>

      <div className="mechanism">
        <h3>{p.compareTitle}</h3>
        <p>{p.compare}</p>
      </div>
    </section>
  )
}

function Areas({ area, openArea }: { area: number; openArea: (i: number) => void }) {
  const a = g.areas[area]
  const meta = AREAS[area]
  const last = AREAS.length - 1
  return (
    <section className="info-sec areas" aria-labelledby="area-title">
      <h2 className="sr-only">{g.areasTitle}</h2>
      <div className="area-layout">
        <nav className="area-nav" aria-label={g.areasTitle}>
          {g.groups.map((group, gi) => (
            <div key={group} className="area-group">
              <p className="area-group-title">{group}</p>
              <ul>
                {AREAS.map((m, i) =>
                  m.group === gi ? (
                    <li key={i}>
                      <button type="button" aria-current={i === area ? 'true' : undefined} onClick={() => openArea(i)}>
                        <span className="an-num">{num(i)}</span>
                        {g.areas[i].title}
                      </button>
                    </li>
                  ) : null,
                )}
              </ul>
            </div>
          ))}
        </nav>
        <label className="area-select">
          <span className="sr-only">{g.areasTitle}</span>
          <select value={area} onChange={(e) => openArea(+e.target.value)}>
            {g.groups.map((group, gi) => (
              <optgroup key={group} label={group}>
                {AREAS.map((m, i) =>
                  m.group === gi ? (
                    <option key={i} value={i}>
                      {num(i)} · {g.areas[i].title}
                    </option>
                  ) : null,
                )}
              </optgroup>
            ))}
          </select>
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M7 10l5 5 5-5" />
          </svg>
        </label>

        <article className="area-card" key={area}>
          <figure className="area-fig">
            <img src={img(meta.img)} alt="" loading="lazy" decoding="async" />
            {a.caption && <figcaption>{a.caption}</figcaption>}
          </figure>
          <div className="area-body">
            <p className="area-num" aria-hidden="true">
              {num(area)}
            </p>
            <h3 id="area-title">{a.title}</h3>
            <p className="area-muscles">{a.muscles}</p>
            <Badge level={meta.evidence} />
            <dl className="area-stats" style={{ '--n': a.stats.length } as CSSProperties}>
              {a.stats.map(([label, value], i) => (
                <div key={label} className={i === 0 ? 'lead' : undefined}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <ul className="points">
              {a.steps.map((s) => (
                <li key={s}>
                  <Rich text={s} />
                </li>
              ))}
            </ul>
            {a.tip && (
              <p className="callout tip">
                <span aria-hidden="true">★</span>
                {a.tip}
              </p>
            )}
            {a.warn && (
              <p className="callout warn">
                <span aria-hidden="true">!</span>
                {a.warn}
              </p>
            )}
            <p className="area-src">
              {g.sources}: {meta.sources.join(', ')}
            </p>
          </div>
        </article>
      </div>
      <div className="tab-next area-pager">
        {area > 0 ? (
          <button type="button" className="btn btn-line" onClick={() => openArea(area - 1)}>
            <span aria-hidden="true">←</span> {g.prev}
          </button>
        ) : (
          <span />
        )}
        {area < last && (
          <button type="button" className="btn btn-line" onClick={() => openArea(area + 1)}>
            {g.next}: {g.areas[area + 1].title} <span aria-hidden="true">→</span>
          </button>
        )}
      </div>
    </section>
  )
}

function Dosing({ openArea }: { openArea: (i: number) => void }) {
  const d = g.dosing
  return (
    <section className="info-sec" aria-labelledby="dose-title">
      <h2 id="dose-title">{d.title}</h2>
      <div className="table-wrap">
        <table className="data-table dose-table guide-doses">
          <thead>
            <tr>
              {d.cols.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {d.rows.map((row, i) => (
              <tr key={i}>
                <th scope="row">
                  <button type="button" className="link-btn" onClick={() => openArea(i)}>
                    <span className="an-num">{num(i)}</span>
                    {g.areas[i].title}
                  </button>
                </th>
                <td>{row}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">
        <b>{d.noteTitle}</b> {d.note}
      </p>
    </section>
  )
}

function Safety() {
  const s = g.safety
  return (
    <section className="info-sec" aria-labelledby="safety-title">
      <h2 id="safety-title">{s.title}</h2>
      <div className="safety-grid">
        <div className="study warn">
          <h3>{s.contraTitle}</h3>
          <ul className="points">
            {s.contra.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="study">
          <h3>{s.warnTitle}</h3>
          <ul className="points">
            {s.warn.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="study">
          <h3>{s.popTitle}</h3>
          <dl className="pops">
            {s.pop.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="study report">
          <p>
            <b>{s.reportTitle}</b> {s.report}
          </p>
        </div>
      </div>
      <details className="refs">
        <summary>{s.refsTitle}</summary>
        <ol>
          {REFERENCES.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
      </details>
      <p className="note">{s.disclaimer}</p>
    </section>
  )
}
