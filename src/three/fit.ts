import { MathUtils, Vector3, type Group, type Mesh, type Object3D, type PerspectiveCamera } from 'three'
import { kindOf, measureRegion, type Kind, type Layout } from '../lib/layout'
import { KEYFRAMES, PRODUCTS_KEY } from './keyframes'
import { poseScene, refs, sceneReady, type PoseInput } from './pose'

/** The region the stage was last fitted into (CSS px). The phone Rig re-centers within free space below the header. */
export let lastRegion: { top: number; bottom: number } | null = null

/** Keep this much free space around the union of all poses (fraction of the region). */
const MARGIN = 0.05
/** Never blow the scene up beyond this, even on very large regions. */
const MAX_SCALE: Record<Kind, number> = { desktop: 1.12, compact: 1.3 }

/** Every pose the scene can be in at rest: each keyframe, plus each product opened. */
function samples(kind: Kind): PoseInput[] {
  const K = KEYFRAMES[kind]
  const at = (S: PoseInput['S'], i: number, open: number): PoseInput => ({
    S, sel: [0, 1, 2].map((j) => +(j === i)), open, spin: 0, car: i, float: 0, kind,
  })
  const list = K.map((S) => at(S, 2, 0))
  for (let i = 0; i < 3; i++) {
    list.push(at(K[PRODUCTS_KEY], i, 0), at(K[PRODUCTS_KEY], i, 1))
  }
  return list
}

const v = new Vector3()
interface Bounds { x0: number; x1: number; y0: number; y1: number }

/** Screen-space (NDC) bounds of all visible geometry, from the real vertices. */
function measure(list: PoseInput[], camera: PerspectiveCamera): Bounds {
  const b = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity }
  const roots: Object3D[] = [...refs.boxes, refs.vial, ...refs.showVials].filter((o): o is Group => !!o)
  for (const input of list) {
    poseScene(input)
    refs.stage!.updateMatrixWorld(true)
    for (const root of roots) {
      root.traverseVisible((obj) => {
        const mesh = obj as Mesh
        if (!mesh.isMesh) return
        const pos = mesh.geometry.attributes.position
        for (let i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld).project(camera)
          if (v.x < b.x0) b.x0 = v.x
          if (v.x > b.x1) b.x1 = v.x
          if (v.y < b.y0) b.y0 = v.y
          if (v.y > b.y1) b.y1 = v.y
        }
      })
    }
  }
  return b
}

/**
 * Scale and move the stage so every keyframe fits the free screen region with a margin.
 * Runs on resize only; the render loop re-poses the live state afterwards.
 */
export function fitStage(camera: PerspectiveCamera, width: number, height: number, layout: Layout) {
  const stage = refs.stage
  if (!stage || !sceneReady() || width < 1 || height < 1) return
  const kind = kindOf(layout)

  camera.clearViewOffset()
  camera.aspect = width / height
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()

  const r = measureRegion(layout, width)
  lastRegion = { top: r.top, bottom: r.bottom }
  const R = {
    x0: (r.left / width) * 2 - 1,
    x1: (r.right / width) * 2 - 1,
    y0: 1 - (r.bottom / height) * 2,
    y1: 1 - (r.top / height) * 2,
  }
  const halfH = camera.position.length() * Math.tan(MathUtils.degToRad(camera.fov / 2))
  const halfW = halfH * camera.aspect
  const list = samples(kind)

  stage.rotation.set(0, 0, 0)
  stage.position.set(0, 0, 0)
  let s = 1
  // Perspective makes scale and offset slightly non-linear; a few passes converge.
  for (let pass = 0; pass < 4; pass++) {
    stage.scale.setScalar(s)
    const b = measure(list, camera)
    if (!isFinite(b.x0)) return
    const k = Math.min((R.x1 - R.x0) / (b.x1 - b.x0), (R.y1 - R.y0) / (b.y1 - b.y0)) * (1 - MARGIN)
    const sNext = Math.min(s * k, MAX_SCALE[kind])
    const kk = sNext / s
    const origin = v.copy(stage.position).project(camera)
    const ox = origin.x
    const oy = origin.y
    const targetX = (R.x0 + R.x1) / 2 - ((b.x0 + b.x1) / 2 - ox) * kk
    const targetY = (R.y0 + R.y1) / 2 - ((b.y0 + b.y1) / 2 - oy) * kk
    stage.position.x += (targetX - ox) * halfW
    stage.position.y += (targetY - oy) * halfH
    s = sNext
  }
  stage.scale.setScalar(s)
}
