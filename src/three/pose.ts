import { Euler, MathUtils, Quaternion, Vector3, type Group, type Object3D } from 'three'
import { FLAP_OPEN, H, VR } from './constants'
import { CAROUSEL, OPEN, ROW_DESKTOP, type Pose } from './keyframes'
import type { Kind } from '../lib/layout'

/** Scene objects the pose code drives; filled in by ref callbacks as components mount. */
export const refs = {
  stage: null as Group | null,
  boxes: [null, null, null] as (Group | null)[],
  flaps: [null, null, null] as (Object3D | null)[],
  /** The vial that travels with the scroll story (500). */
  vial: null as Group | null,
  /** One vial per box for the product viewer. */
  showVials: [null, null, null] as (Group | null)[],
}

export const sceneReady = () =>
  !!refs.stage && !!refs.vial && refs.boxes.every(Boolean) && refs.flaps.every(Boolean) && refs.showVials.every(Boolean)

export interface PoseInput {
  S: Pose
  sel: readonly number[]
  open: number
  spin: number
  /** Carousel position (continuous product index) incl. live swipe offset. */
  car: number
  float: number
  kind: Kind
}

const BOX_KEYS = [
  ['ax', 'ay', 'az', 'arx', 'ary', 'as'],
  ['bx', 'by', 'bz', 'brx', 'bry', 'bs'],
  ['mx', 'my', 'mz', 'mrx', 'mry', 'ms'],
] as const
const FLOAT_FACTOR = [0.9, 0.8, 1]
/** Vial lying in the box: cap toward the +x opening. */
const LYING = new Quaternion().setFromEuler(new Euler(0, 0, -Math.PI / 2))
/** Height of a lying vial's axis above the box center (resting on the floor). */
const VIAL_FLOOR = -H / 2 + VR + 0.02

const pA = new Vector3()
const pB = new Vector3()
const qA = new Quaternion()
const qB = new Quaternion()
const eB = new Euler()

function rowPose(i: number, kind: Kind, car: number) {
  if (kind === 'desktop') return ROW_DESKTOP[i]
  const d = i - car
  const a = Math.min(Math.abs(d), 1)
  return {
    x: d * CAROUSEL.spacing,
    y: 0,
    z: -CAROUSEL.depth * a,
    rx: CAROUSEL.rx,
    ry: CAROUSEL.ry + d * CAROUSEL.turn,
    // One box at a time: neighbors shrink away as they slide out.
    s: Math.abs(d) < 0.98 ? CAROUSEL.s * (1 - 0.5 * a) : 0,
  }
}

function placeBox(b: Group, x: number, y: number, z: number, rx: number, ry: number, rz: number, s: number, lift: number) {
  b.position.set(x, y + lift * 0.22, z + lift * 0.55)
  b.rotation.set(rx, ry + lift * 0.2, rz)
  b.scale.setScalar(Math.max(s * (1 + lift * 0.1), 0.0001))
  b.visible = s > 0.002
}

/** Pose every box and vial for one animation state. */
export function poseScene({ S, sel, open, spin, car, float, kind }: PoseInput) {
  const o3 = OPEN[kind]
  const on = S.row
  const k = S as unknown as Record<string, number>

  for (let i = 0; i < 3; i++) {
    const box = refs.boxes[i]!
    const [kx, ky, kz, krx, kry, ks] = BOX_KEYS[i]
    const rp = rowPose(i, kind, car)
    const w = sel[i]
    const o = open * on * w
    const oth = open * on * (1 - w)

    let x = MathUtils.lerp(k[kx], rp.x, on)
    let y = MathUtils.lerp(k[ky], rp.y, on) + float * FLOAT_FACTOR[i]
    let z = MathUtils.lerp(k[kz], rp.z, on)
    let rx = MathUtils.lerp(k[krx], rp.rx, on)
    let ry = MathUtils.lerp(k[kry], rp.ry, on)
    let s = MathUtils.lerp(k[ks], rp.s, on)

    x += (o3.x - x) * o
    y += o3.y * o
    z += o3.z * o - o3.back * oth
    rx += (o3.rx - rx) * o
    ry += (o3.ry - ry) * o + spin * w * on
    s *= (1 + o3.grow * o) * (1 - o3.shrink * oth)
    const lift = o3.lift ? on * w * (1 - o) : 0

    placeBox(box, x, y, z, rx, ry, i === 2 ? S.mrz : 0, s, lift)
    refs.flaps[i]!.rotation.z = Math.max(i === 2 ? S.flap : 0, o) * FLAP_OPEN

    // Product viewer: this box's vial slides out of the opened end.
    const sv = refs.showVials[i]!
    if (o > 0.004 && box.visible) {
      box.updateMatrix()
      sv.position.set(o * o3.slide, VIAL_FLOOR + 0.08 * Math.sin(o * Math.PI), 0).applyMatrix4(box.matrix)
      sv.quaternion.copy(box.quaternion).multiply(LYING)
      sv.scale.setScalar(box.scale.x)
      sv.visible = true
    } else {
      sv.visible = false
    }
  }

  // Scroll-story vial: blend from lying in the 500 box to its free pose.
  const box500 = refs.boxes[2]!
  const vial = refs.vial!
  box500.updateMatrix()
  pA.set(S.vl, VIAL_FLOOR, 0).applyMatrix4(box500.matrix)
  qA.copy(box500.quaternion).multiply(LYING)
  qB.setFromEuler(eB.set(S.vrx, S.vry, S.vrz))
  pB.set(S.vx, S.vy + float * 1.2, S.vz)
  const f = MathUtils.smoothstep(S.vfree, 0, 1)
  vial.position.lerpVectors(pA, pB, f)
  vial.quaternion.slerpQuaternions(qA, qB, f)
  const vs = MathUtils.lerp(box500.scale.x, S.vs, f)
  vial.scale.setScalar(Math.max(vs, 0.0001))
  vial.visible = vs > 0.003 && (f > 0 || box500.visible)
}
