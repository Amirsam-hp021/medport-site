import { useRef, type CSSProperties, type PointerEvent } from 'react'
import { t } from '../content'
import { Icon } from '../components/Icons'
import { glStatus } from '../lib/device'
import { kindOf, layoutStore } from '../lib/layout'
import { useStore } from '../lib/store'
import { STRENGTH_COLORS, STRENGTHS } from '../three/constants'
import { requestRender, view, viewer } from '../three/state'

const TURN_STEP = 0.6
const DRAG_TURN = 0.012

interface Drag {
  id: number
  startX: number
  lastX: number
  startTime: number
  width: number
}

/**
 * Product viewer controls. Desktop: three cards, drag the 3D area to turn the box.
 * Phone / landscape: one box at a time; swipe or ‹ › to switch, chips to pick, ↺ ↻ to turn.
 */
export function ProductViewer() {
  const { selected, open } = useStore(viewer)
  const no3d = useStore(glStatus) === 'unavailable'
  const strength = STRENGTHS[selected]
  const p = t.products
  const drag = useRef<Drag | null>(null)

  const turn = (delta: number) => {
    view.spinT += delta
    requestRender()
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (no3d || (e.pointerType === 'mouse' && e.button !== 0)) return
    drag.current = { id: e.pointerId, startX: e.clientX, lastX: e.clientX, startTime: performance.now(), width: e.currentTarget.clientWidth }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    if (kindOf(layoutStore.get()) === 'compact') {
      // Carousel follows the finger; rubber-band past the first/last product.
      let offset = -(e.clientX - d.startX) / (d.width * 0.6)
      const target = view.car + offset
      if (target < 0 || target > STRENGTHS.length - 1) offset *= 0.35
      view.drag = offset
      view.dragging = true
    } else {
      view.spinT += (e.clientX - d.lastX) * DRAG_TURN
    }
    d.lastX = e.clientX
    requestRender()
  }

  const endDrag = (e: PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    view.dragging = false
    if (!cancelled && kindOf(layoutStore.get()) === 'compact') {
      const dx = e.clientX - d.startX
      const flick = Math.abs(dx) > 24 && Math.abs(dx) / (performance.now() - d.startTime) > 0.5
      const current = viewer.get().selected
      const next = Math.max(0, Math.min(STRENGTHS.length - 1, current + (dx < 0 ? 1 : -1)))
      if ((Math.abs(dx) > d.width * 0.15 || flick) && next !== current) {
        // Hand the finger offset over to the carousel position so the switch continues smoothly.
        view.car += view.drag
        view.drag = 0
        viewer.show(next)
      }
    }
    requestRender()
  }

  const style = {
    '--accent': STRENGTH_COLORS[strength].dark,
    '--accent-soft': STRENGTH_COLORS[strength].soft,
  } as CSSProperties

  return (
    <section id="products" className="sec products-sec" aria-labelledby="products-title" style={style}>
      <div
        className="drag-area"
        aria-hidden="true"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => endDrag(e, false)}
        onPointerCancel={(e) => endDrag(e, true)}
      />
      <div className="copy">
        <h2 id="products-title">{p.title}</h2>
        <p className="body products-intro">{p.body}</p>

        <div className="picker">
          <button
            type="button"
            className="icon-btn only-compact"
            aria-label={p.prev}
            disabled={selected === 0}
            onClick={() => viewer.show(selected - 1)}
          >
            <Icon name="left" />
          </button>
          <ul className="products" aria-label={p.listLabel}>
            {STRENGTHS.map((k, i) => {
              const on = i === selected
              return (
                <li key={k}>
                  <button
                    type="button"
                    aria-pressed={on}
                    style={{ '--c': STRENGTH_COLORS[k].soft } as CSSProperties}
                    onClick={() => viewer.choose(i)}
                  >
                    <i className="dot" aria-hidden="true" />
                    <span className="product-name">
                      <b>
                        <span className="long">{p.items[i].name} </span>
                        {k}
                      </b>
                      <span className="long units">{p.items[i].units}</span>
                    </span>
                    <em className="long">{on ? p.selected : p.view}</em>
                  </button>
                </li>
              )
            })}
          </ul>
          <button
            type="button"
            className="icon-btn only-compact"
            aria-label={p.next}
            disabled={selected === STRENGTHS.length - 1}
            onClick={() => viewer.show(selected + 1)}
          >
            <Icon name="right" />
          </button>
        </div>

        <div className="viewer-controls">
          <button
            type="button"
            className="btn btn-accent"
            aria-pressed={open}
            disabled={no3d}
            onClick={() => viewer.setOpen(!open)}
          >
            {open ? p.close : p.open}
          </button>
          <button type="button" className="icon-btn" aria-label={p.turnLeft} disabled={no3d} onClick={() => turn(-TURN_STEP)}>
            <Icon name="left" className="only-desktop" />
            <Icon name="turnLeft" className="only-compact" />
          </button>
          <button type="button" className="icon-btn" aria-label={p.turnRight} disabled={no3d} onClick={() => turn(TURN_STEP)}>
            <Icon name="right" className="only-desktop" />
            <Icon name="turnRight" className="only-compact" />
          </button>
        </div>

        <p className="hint">
          {no3d ? (
            p.hintNo3d
          ) : (
            <>
              <span className="only-desktop">{p.hintDrag}</span>
              <span className="only-compact">{p.hintSwipe}</span>
            </>
          )}
        </p>
        <p className="sr-only" aria-live="polite">
          {p.status(strength, open)}
        </p>
      </div>
    </section>
  )
}
