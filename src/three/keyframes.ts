import { W } from './constants'
import type { Kind } from '../lib/layout'

/**
 * One flat object animated by scroll. Prefixes:
 *   m*  = Medport 500 box (the hero box)     a* = 150 box     b* = 300 box
 *   v*  = the hero vial (free pose), vl = how far it has slid out of the box, vfree = 0 in box → 1 free
 *   flap = 500 box flap (0 closed → 1 open)
 *   row  = 0 → 1 blends all boxes into the product viewer layout
 *   idle = strength of the idle float (0 = still, render on demand only)
 * Position units: 1 = 40 mm, before the stage is scaled to fit the screen.
 */
export interface Pose {
  mx: number; my: number; mz: number; mrx: number; mry: number; mrz: number; ms: number
  flap: number; vl: number; vfree: number
  vx: number; vy: number; vz: number; vrx: number; vry: number; vrz: number; vs: number
  ax: number; ay: number; az: number; arx: number; ary: number; as: number
  bx: number; by: number; bz: number; brx: number; bry: number; bs: number
  row: number; idle: number
}

const base: Pose = {
  mx: 0, my: 0, mz: 0, mrx: 0.18, mry: -0.55, mrz: 0, ms: 1.15,
  flap: 0, vl: 0, vfree: 0,
  vx: 0, vy: 0, vz: 0, vrx: 0, vry: 0, vrz: 0, vs: 1,
  ax: -1.2, ay: 0, az: -3, arx: 0.12, ary: -0.4, as: 0,
  bx: 0, by: 0, bz: -3, brx: 0.12, bry: -0.4, bs: 0,
  row: 0, idle: 0,
}

/** Vial rotation that turns the text part of the label toward the camera. */
export const LABEL_FRONT = 0.72
/** Hero vial parked above the frame once it has been shown. */
const vialAway = { vfree: 1, vx: 0.25, vy: 2.6, vz: -1, vry: -4, vs: 0 }

/** Product viewer layout per box (index 0 = 150, 1 = 300, 2 = 500). Desktop: all three in a row. */
export const ROW_DESKTOP = [
  { x: -1.95, y: 0, z: 0, rx: 0.12, ry: -0.3, s: 0.66 },
  { x: -0.35, y: 0, z: 0, rx: 0.12, ry: -0.3, s: 0.66 },
  { x: 1.25, y: 0, z: 0, rx: 0.12, ry: -0.3, s: 0.66 },
]

/** Compact layouts: a carousel, one box centered at a time. */
export const CAROUSEL = { spacing: 3.2, rx: 0.14, ry: -0.35, turn: 0.5, s: 1.0, depth: 0.6 }

/** Where the selected box goes when opened in the product viewer. */
export const OPEN: Record<Kind, {
  x: number; y: number; z: number; rx: number; ry: number
  grow: number; slide: number; back: number; shrink: number; lift: boolean
  /** Where the vial stands once out of the box: extra screen-right and toward-camera offset. */
  standX: number; standZ: number
}> = {
  desktop: { x: -0.95, y: -0.1, z: 0.3, rx: 0.26, ry: -0.95, grow: 0.22, slide: W / 2 + 0.9, back: 1.6, shrink: 0.3, lift: true, standX: 0.15, standZ: 0.25 },
  // Narrow screens: box shifts further left and the vial slides out less so both fit the width.
  compact: { x: -0.7, y: -0.1, z: 0.2, rx: 0.26, ry: -0.95, grow: 0.1, slide: W / 2 + 0.55, back: 0, shrink: 0, lift: false, standX: 0.6, standZ: 0.45 },
}

/** Keyframes, one per section: hero, inside, vial, products, handling, company, contact. */
export const KEYFRAMES: Record<Kind, Pose[]> = {
  desktop: [
    { ...base, idle: 1 },
    { ...base, mx: -0.35, my: -0.15, mz: 0.3, mrx: 0.3, mry: -1.05, flap: 1, vl: W / 2 + 0.85 },
    {
      ...base, mx: -1.4, my: -1.05, mz: -1.6, mrx: 0.22, mry: -0.75, ms: 0.9, flap: 1, vl: W / 2 + 0.85,
      vfree: 1, vx: 0.25, vy: 0.15, vz: 1.3, vrx: 0.1, vry: LABEL_FRONT, vs: 2.0, idle: 0.6,
    },
    {
      ...base, ...vialAway, row: 1, idle: 1,
      mx: ROW_DESKTOP[2].x, my: 0, mz: 0, mrx: ROW_DESKTOP[2].rx, mry: ROW_DESKTOP[2].ry, ms: ROW_DESKTOP[2].s,
      ax: ROW_DESKTOP[0].x, ay: 0, az: 0, arx: ROW_DESKTOP[0].rx, ary: ROW_DESKTOP[0].ry, as: ROW_DESKTOP[0].s,
      bx: ROW_DESKTOP[1].x, by: 0, bz: 0, brx: ROW_DESKTOP[1].rx, bry: ROW_DESKTOP[1].ry, bs: ROW_DESKTOP[1].s,
    },
    { ...base, ...vialAway, mx: 0.2, my: 0, mz: 0.4, mrx: 1.0, mry: -0.18, ms: 1.3, ax: -5, az: -2, bx: 5, bz: -2 },
    { ...base, ...vialAway, mx: 0.3, my: 0.05, mz: 0, mrx: 0.2, mry: -2.55, ms: 1.15 },
    { ...base, ...vialAway, mx: 0.6, my: -0.1, mz: -0.4, mrx: 0.24, mry: -3.75, ms: 0.95 },
  ],
  compact: [
    { ...base, idle: 1 },
    { ...base, mx: -0.7, my: -0.1, mz: 0, mrx: 0.3, mry: -1.05, flap: 1, vl: W / 2 + 0.6 },
    {
      ...base, mx: -0.85, my: -0.8, mz: -2, mrx: 0.22, mry: -0.75, ms: 0.8, flap: 1, vl: W / 2 + 0.6,
      vfree: 1, vx: 0.1, vy: 0.15, vz: 0.8, vrx: 0.08, vry: LABEL_FRONT, vs: 1.6, idle: 0.6,
    },
    { ...base, ...vialAway, row: 1, idle: 1, mx: 0, my: 0, mz: 0, mrx: CAROUSEL.rx, mry: CAROUSEL.ry, ms: CAROUSEL.s },
    // Phones: less top-down than desktop so the box front stays readable, and small enough to stay on screen.
    { ...base, ...vialAway, mx: 0, my: 0, mz: 0, mrx: 0.62, mry: -0.3, ms: 1.0 },
    { ...base, ...vialAway, mx: 0, my: 0.05, mz: 0, mrx: 0.2, mry: -2.55, ms: 1.1 },
    { ...base, ...vialAway, mx: 0.1, my: -0.1, mz: -0.4, mrx: 0.24, mry: -3.75, ms: 0.95 },
  ],
}

/** Index of the product viewer keyframe. */
export const PRODUCTS_KEY = 3
