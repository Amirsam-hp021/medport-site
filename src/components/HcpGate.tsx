import { useEffect, useRef, useState } from 'react'
import { t } from '../content'
import { LangSwitch } from './LangSwitch'

const KEY = 'medport-hcp-confirmed'

function confirmed(): boolean {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

/**
 * "Are you a healthcare professional?" screen on the first visit.
 * The answer is remembered in this browser; the page behind is inert until it is answered.
 */
export function HcpGate() {
  const [open, setOpen] = useState(() => !confirmed())
  const [denied, setDenied] = useState(false)
  const card = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const outside = [document.querySelector('main'), document.querySelector('.site-header'), document.querySelector('.site-footer')]
    outside.forEach((el) => el?.setAttribute('inert', ''))
    document.body.classList.add('gate-open')
    return () => {
      outside.forEach((el) => el?.removeAttribute('inert'))
      document.body.classList.remove('gate-open')
    }
  }, [open])

  useEffect(() => {
    if (open) card.current?.querySelector<HTMLElement>('h2')?.focus()
  }, [open, denied])

  if (!open) return null

  const accept = () => {
    try {
      localStorage.setItem(KEY, '1')
    } catch {
      /* private mode: ask again next visit */
    }
    setOpen(false)
  }

  const g = t.gate
  return (
    <div className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-title" aria-describedby="gate-body">
      <div className="gate-card" ref={card}>
        <div className="gate-top">
          <span className="logo gate-logo" aria-hidden="true" />
          <LangSwitch />
        </div>
        {denied ? (
          <>
            <h2 id="gate-title" tabIndex={-1}>
              {g.deniedTitle}
            </h2>
            <p id="gate-body">{g.denied}</p>
            <div className="gate-actions">
              <button type="button" className="btn btn-line" onClick={() => setDenied(false)}>
                {g.back}
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 id="gate-title" tabIndex={-1}>
              {g.title}
            </h2>
            <p id="gate-body">{g.body}</p>
            <p className="gate-q">{g.question}</p>
            <div className="gate-actions">
              <button type="button" className="btn btn-solid" onClick={accept}>
                {g.yes}
              </button>
              <button type="button" className="btn btn-line" onClick={() => setDenied(true)}>
                {g.no}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
