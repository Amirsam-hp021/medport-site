import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { page } from '../content'
import { Header } from '../components/Header'
import { HcpGate } from '../components/HcpGate'
import { Molecules } from '../components/Molecules'
import { glStatus, hasWebGL } from '../lib/device'
import { useStore } from '../lib/store'
import { Footer } from '../sections/Sections'

const AboutScene = lazy(() => import('../three/AboutScene'))

class GlBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    glStatus.set('unavailable')
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

/**
 * Frame for every sub-page (About, Medical information, Contact): glass molecules behind,
 * header, footer and the HCP gate. Adds `page-sub page-<name>` to <body> for page styles.
 */
export function PageShell({ className, children }: { className: string; children: ReactNode }) {
  const status = useStore(glStatus)
  const [mount3d, setMount3d] = useState(false)

  useEffect(() => {
    const classes = ['page-sub', `page-${page}`]
    document.body.classList.add(...classes)
    const raf = requestAnimationFrame(() => {
      if (hasWebGL()) setMount3d(true)
      else glStatus.set('unavailable')
    })
    return () => {
      cancelAnimationFrame(raf)
      document.body.classList.remove(...classes)
    }
  }, [])

  return (
    <>
      {mount3d && status !== 'unavailable' && (
        <GlBoundary>
          <Suspense fallback={null}>
            <AboutScene />
          </Suspense>
        </GlBoundary>
      )}
      {status === 'unavailable' && <Molecules />}
      <Header />
      <main className={className} id="top">
        {children}
      </main>
      <Footer />
      <HcpGate />
    </>
  )
}

/** Title block at the top of a sub-page. */
export function PageHead({ kicker, title, lede, id }: { kicker: string; title: string; lede: string; id: string }) {
  return (
    <section className="page-head" aria-labelledby={id}>
      <p className="kicker">{kicker}</p>
      <h1 id={id}>{title}</h1>
      <p className="lede">{lede}</p>
    </section>
  )
}
