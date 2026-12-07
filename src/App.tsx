import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { Header } from './components/Header'
import { HcpGate } from './components/HcpGate'
import { Molecules } from './components/Molecules'
import { StaticBox } from './components/StaticBox'
import { glStatus, hasWebGL } from './lib/device'
import { useStore } from './lib/store'
import { ProductViewer } from './sections/ProductViewer'
import { Company, Contact, Footer, Handling, Hero, Inside, VialStory } from './sections/Sections'

const Scene = lazy(() => import('./three/Scene'))

/** Any WebGL failure while creating the scene falls back to the static image. */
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

/** Run after the browser has painted the HTML, so the 3D never delays first paint. */
function afterPaint(fn: () => void): () => void {
  const hasIdle = 'requestIdleCallback' in window
  let idle = 0
  const raf = requestAnimationFrame(() => {
    idle = hasIdle ? window.requestIdleCallback(fn, { timeout: 1200 }) : window.setTimeout(fn, 200)
  })
  return () => {
    cancelAnimationFrame(raf)
    if (hasIdle) window.cancelIdleCallback(idle)
    else clearTimeout(idle)
  }
}

export default function App() {
  const status = useStore(glStatus)
  const [mount3d, setMount3d] = useState(false)

  useEffect(
    () =>
      afterPaint(() => {
        if (hasWebGL()) {
          glStatus.set('loading')
          setMount3d(true)
        } else {
          glStatus.set('unavailable')
        }
      }),
    [],
  )

  useEffect(() => {
    let dispose: (() => void) | undefined
    let alive = true
    import('./fx/scrollFx').then((m) => {
      if (alive) dispose = m.initScrollFx()
    })
    return () => {
      alive = false
      dispose?.()
    }
  }, [])

  return (
    <>
      {/* Measures the small viewport height and safe areas for the 3D layout. */}
      <div id="vp-probe" aria-hidden="true" />
      {/* Flat SVG molecules only when there is no 3D; otherwise Molecules3D draws them in the scene. */}
      {status === 'unavailable' && <Molecules />}
      {mount3d && status !== 'unavailable' && (
        <GlBoundary>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </GlBoundary>
      )}
      {status === 'unavailable' && <StaticBox />}
      <Header />
      <main>
        <Hero />
        <Inside />
        <VialStory />
        <ProductViewer />
        <Handling />
        <Company />
        <Contact />
      </main>
      <Footer />
      <HcpGate />
    </>
  )
}
