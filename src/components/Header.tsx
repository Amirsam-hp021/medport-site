import { useEffect, useRef, useState } from 'react'
import { isCurrent, navHref, page, pageHref, t } from '../content'
import { MQ } from '../lib/layout'
import { Icon } from './Icons'
import { LangSelect, LangSwitch } from './LangSwitch'

const FOCUSABLE = 'a[href], button:not([disabled]), select'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Menu open: page behind is inert, Esc closes, Tab cycles inside toggle + panel.
  useEffect(() => {
    if (!open) return
    const outside = [document.querySelector('main'), document.querySelector('.site-footer')]
    outside.forEach((el) => el?.setAttribute('inert', ''))
    document.body.classList.add('menu-open')
    panel.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
        return
      }
      if (e.key !== 'Tab' || !panel.current || !toggle.current) return
      const items = [toggle.current, ...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)]
      const i = items.indexOf(document.activeElement as HTMLElement)
      const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : i === items.length - 1 ? 0 : i + 1
      e.preventDefault()
      items[next].focus()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      outside.forEach((el) => el?.removeAttribute('inert'))
      document.body.classList.remove('menu-open')
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  // The menu only exists in phone layouts; close it when the desktop nav takes over.
  useEffect(() => {
    const mq = matchMedia(MQ.desktop)
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="bar">
        <a href={page === 'home' ? '#top' : pageHref('home')} className="logo" aria-label={t.nav.home} onClick={close} />
        <nav className="nav-desktop" aria-label={t.nav.main}>
          <ul>
            {t.nav.links.map((l) => (
              <li key={l.href}>
                <a href={navHref(l.href)} aria-current={isCurrent(l.href) ? 'page' : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="bar-actions">
          <LangSwitch className="only-desktop" />
          <LangSelect className="only-compact" />
          <a className="btn btn-line btn-small header-contact" aria-current={page === 'contact' ? 'page' : undefined} href={navHref('contact/')}>
            {t.nav.contact}
          </a>
          <button
            ref={toggle}
            type="button"
            className="icon-btn menu-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
      <div id="site-menu" ref={panel} className="menu-panel" hidden={!open}>
        <nav aria-label={t.nav.main}>
          <ul>
            {t.nav.links.map((l) => (
              <li key={l.href}>
                <a href={navHref(l.href)} onClick={close} aria-current={isCurrent(l.href) ? 'page' : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-solid" href={navHref('contact/')} onClick={close}>
          {t.nav.contact}
        </a>
        <LangSwitch className="lang-big" />
      </div>
    </header>
  )
}
