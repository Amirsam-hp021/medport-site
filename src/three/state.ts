import { createStore } from '../lib/store'
import { KEYFRAMES, type Pose } from './keyframes'

/**
 * Mutable animation state shared by scroll triggers, the product UI and the render loop.
 * Plain objects (no three.js) so the HTML UI can write to them before the 3D chunk loads.
 */

/** Scroll-driven pose, tweened between keyframes. */
export const S: Pose = { ...KEYFRAMES.desktop[0] }

/** Selection weight per box (150, 300, 500); tweened so the selected box eases forward. */
export const sel = { w0: 0, w1: 0, w2: 1 }
export const selWeights = () => [sel.w0, sel.w1, sel.w2]

export const view = {
  /** 0 closed → 1 open (product viewer). */
  open: 0,
  /** Current and target extra turn of the selected box (drag / turn buttons). */
  spin: 0,
  spinT: 0,
  /** Carousel position as a continuous product index, and live finger offset while swiping. */
  car: 2,
  drag: 0,
  dragging: false,
}

/** Pointer position for desktop parallax, -1…1. */
export const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

/** Product viewer state owned by the HTML UI; the 3D scene animates toward it. */
export interface ViewerState {
  selected: number
  open: boolean
}
const viewerStore = createStore<ViewerState>({ selected: 2, open: false })

export const viewer = {
  ...viewerStore,
  /** Card click: selecting the current product toggles the box. */
  choose(i: number) {
    const s = viewerStore.get()
    viewerStore.set(i === s.selected ? { ...s, open: !s.open } : { ...s, selected: i })
  },
  /** Carousel prev/next/swipe: switch product, keep open/closed. */
  show(i: number) {
    const s = viewerStore.get()
    const next = Math.max(0, Math.min(2, i))
    if (next !== s.selected) viewerStore.set({ ...s, selected: next })
  },
  setOpen(open: boolean) {
    const s = viewerStore.get()
    if (s.open !== open) viewerStore.set({ ...s, open })
  },
}

/** True while the page background is navy (company + contact). */
export const deepStore = createStore(false)

let render: () => void = () => {}
/** Ask the 3D scene to draw a frame (it renders on demand). No-op until the scene is mounted. */
export const requestRender = () => render()
export const setRenderCallback = (fn: () => void) => {
  render = fn
}
