import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  AdditiveBlending,
  BackSide,
  CanvasTexture,
  Color,
  CylinderGeometry,
  Fog,
  MathUtils,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  SRGBColorSpace,
  Quaternion,
  SphereGeometry,
  Vector3,
  type Group,
  type Material,
} from 'three'
import { useStore } from '../lib/store'
import { layoutStore, type Layout } from '../lib/layout'
import type { DeviceProfile } from '../lib/device'
import { deepStore, pointer, S } from './state'

/**
 * Glass "ball and tube" molecules from the Medport box art, as real 3D objects in the page background.
 *
 * - Outside the fitted stage (fit.ts never measures them), behind the box, placed by screen anchors.
 * - Glass look: nearly clear body with a Fresnel rim (blue band → white edge, added to the physical
 *   shader), a blue back face for thickness, a crisp highlight and a soft caustic glow. Highlights are
 *   counter-rotated each frame so they stay toward the light while the molecules turn.
 * - Depth: scene fog in the page color fades far molecules into the background.
 * - Motion: slow spin and float while the scene idles, drift and tilt with scroll, mouse parallax.
 *   Everything stops with prefers-reduced-motion. Rendering stays on demand.
 */

type Node = [x: number, y: number, z: number, r: number]
interface Cluster {
  nodes: Node[]
  bonds: [number, number][]
}

// Same shapes as the SVG fallback (components/Molecules.tsx), in a 1000-unit box, with depth added.
const CLUSTERS: Record<'a' | 'b' | 'c', Cluster> = {
  a: {
    nodes: [
      [300, 330, 0, 150],
      [620, 210, -140, 95],
      [560, 560, 120, 120],
      [860, 420, -60, 70],
      [230, 720, 90, 85],
      [780, 760, 160, 60],
    ],
    bonds: [[0, 1], [0, 2], [1, 3], [2, 4], [2, 5], [1, 2]],
  },
  b: {
    nodes: [
      [520, 470, 0, 170],
      [200, 260, 130, 90],
      [820, 230, -120, 105],
      [800, 760, 110, 80],
      [260, 780, -150, 65],
    ],
    bonds: [[0, 1], [0, 2], [0, 3], [0, 4]],
  },
  c: {
    nodes: [
      [330, 500, 0, 120],
      [700, 380, -100, 80],
      [690, 720, 90, 60],
    ],
    bonds: [[0, 1], [0, 2]],
  },
}
const UNIT = 1 / 250
const toWorld = ([x, y, z]: Node) => new Vector3((x - 500) * UNIT, -(y - 500) * UNIT, z * UNIT)

/** Where each cluster sits: screen point (NDC), world depth, size, base tilt, scroll drift and spin speed. */
interface Anchor {
  id: keyof typeof CLUSTERS
  nx: number
  ny: number
  z: number
  scale: number
  rx: number
  ry: number
  rz: number
  drift: number
  spin: number
}
const ANCHORS: Record<Layout, Anchor[]> = {
  desktop: [
    // Behind and above the box, between the navigation and the product.
    { id: 'a', nx: 0.4, ny: 0.5, z: -8, scale: 1.05, rx: 0.3, ry: -0.4, rz: -0.15, drift: 0.05, spin: 0.06 },
    { id: 'b', nx: 0.92, ny: -0.86, z: -2.5, scale: 0.95, rx: -0.2, ry: 0.5, rz: 0.2, drift: 0.03, spin: -0.05 },
    // Lower left, under the hero text.
    { id: 'c', nx: -0.78, ny: -0.86, z: -3, scale: 0.6, rx: 0.4, ry: 0.2, rz: 0.4, drift: 0, spin: 0.09 },
    // Small and far, for depth.
    { id: 'c', nx: 0.63, ny: -0.12, z: -16, scale: 0.75, rx: -0.3, ry: 1.2, rz: -0.5, drift: 0.02, spin: 0.07 },
    { id: 'b', nx: -0.04, ny: -0.34, z: -20, scale: 0.7, rx: 0.5, ry: -0.8, rz: 0.3, drift: 0.015, spin: -0.04 },
  ],
  landscape: [
    { id: 'a', nx: -1.0, ny: 1.0, z: -4, scale: 0.9, rx: 0.3, ry: -0.4, rz: -0.15, drift: 0.05, spin: 0.06 },
    { id: 'b', nx: 0.97, ny: -0.95, z: -2.5, scale: 0.8, rx: -0.2, ry: 0.5, rz: 0.2, drift: 0.03, spin: -0.05 },
  ],
  phone: [
    { id: 'a', nx: -1.08, ny: 0.5, z: -4, scale: 0.62, rx: 0.3, ry: -0.4, rz: -0.15, drift: 0.05, spin: 0.06 },
    { id: 'b', nx: 1.1, ny: 0.05, z: -3, scale: 0.55, rx: -0.2, ry: 0.5, rz: 0.2, drift: 0.03, spin: -0.05 },
    { id: 'c', nx: 0.62, ny: 0.74, z: -14, scale: 0.55, rx: -0.3, ry: 1.2, rz: -0.5, drift: 0.02, spin: 0.07 },
  ],
}

/** Sub-pages on phones: the title and intro fill the middle of the screen, so keep to the top band and the edges. */
const PAGE_PHONE: Anchor[] = [
  { id: 'a', nx: -1.1, ny: 0.7, z: -4, scale: 0.55, rx: 0.3, ry: -0.4, rz: -0.15, drift: 0.05, spin: 0.06 },
  { id: 'b', nx: 1.12, ny: 0.66, z: -3, scale: 0.45, rx: -0.2, ry: 0.5, rz: 0.2, drift: 0.03, spin: -0.05 },
  { id: 'c', nx: 0.3, ny: 0.86, z: -14, scale: 0.5, rx: -0.3, ry: 1.2, rz: -0.5, drift: 0.02, spin: 0.07 },
]

/** Material strengths on the light page and on the navy page. */
const LIGHT = { body: 0.1, back: 0.26, tube: 0.16, collar: 0.65, rim: 0.95, glow: 0.35, hi: 0.9 }
const DEEP = { body: 0.04, back: 0.1, tube: 0.06, collar: 0.3, rim: 0.45, glow: 0.14, hi: 0.5 }
type Strengths = typeof LIGHT

/** Fog color per page background, so far molecules sink into the page. */
const FOG = { light: new Color(0xeef3f6), lightDark: new Color(0x111a2b), deep: new Color(0x243151), deepDark: new Color(0x0a1020) }

const approach = (value: number, target: number, rate: number, dt: number) =>
  value + (target - value) * (1 - Math.pow(1 - rate, dt * 60))

/**
 * Fresnel rim for glass: the edge of the shape (where the surface turns away from the camera)
 * goes from a blue band to a white outline, and becomes opaque there. Strength is a shared uniform.
 */
function withRim(mat: MeshPhysicalMaterial, strength: { value: number }, power: number) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.rimStrength = strength
    shader.fragmentShader =
      'uniform float rimStrength;\n' +
      shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        `
        float facing = clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0);
        float fres = pow(1.0 - facing, ${power.toFixed(2)});
        vec3 rimCol = mix(vec3(0.40, 0.60, 0.76), vec3(1.0), smoothstep(0.35, 0.95, fres));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, rimCol, clamp(fres * rimStrength * 1.2, 0.0, 1.0));
        gl_FragColor.a = clamp(gl_FragColor.a + fres * rimStrength, 0.0, 1.0);
        #include <dithering_fragment>`,
      )
  }
  mat.customProgramCacheKey = () => `mol-rim-${power}`
  return mat
}

/** Round, feathered white spot: used for the caustic glow and the highlights, so they have soft edges. */
function softSpot(): CanvasTexture {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.35, 'rgba(255,255,255,0.75)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const tex = new CanvasTexture(canvas)
  tex.colorSpace = SRGBColorSpace
  return tex
}

interface Mats {
  body: MeshPhysicalMaterial
  back: MeshPhysicalMaterial
  tube: MeshPhysicalMaterial
  collar: MeshPhysicalMaterial
  glow: MeshBasicMaterial
  hi: MeshBasicMaterial
}
interface Geo {
  sphere: SphereGeometry
  cyl: CylinderGeometry
  plane: PlaneGeometry
}

function ClusterMesh({ c, mats, geo, onHighlight }: { c: Cluster; mats: Mats; geo: Geo; onHighlight: (g: Group | null) => void }) {
  const parts = useMemo(() => {
    const up = new Vector3(0, 1, 0)
    return c.bonds.map(([i, j]) => {
      const a = toWorld(c.nodes[i])
      const b = toWorld(c.nodes[j])
      const ra = c.nodes[i][3] * UNIT
      const rb = c.nodes[j][3] * UNIT
      const dir = b.clone().sub(a)
      const len = dir.length()
      dir.normalize()
      const q = new Quaternion().setFromUnitVectors(up, dir)
      const w = Math.min(ra, rb) * 0.28
      // Tube between the sphere surfaces; collars where it enters each sphere.
      const s = a.clone().addScaledVector(dir, ra * 0.82)
      const e = b.clone().addScaledVector(dir, -rb * 0.82)
      const tubeLen = len - (ra + rb) * 0.82
      const collar = w * 1.2
      return {
        key: `${i}-${j}`,
        q,
        tube: { pos: s.clone().lerp(e, 0.5), len: tubeLen, w },
        collars: [s.clone().addScaledVector(dir, collar / 2), e.clone().addScaledVector(dir, -collar / 2)],
        collarLen: collar,
      }
    })
  }, [c])

  return (
    <>
      {parts.map((p) => (
        <group key={p.key}>
          <mesh geometry={geo.cyl} material={mats.tube} position={p.tube.pos} quaternion={p.q} scale={[p.tube.w, p.tube.len, p.tube.w]} />
          {p.collars.map((pos, k) => (
            <mesh key={k} geometry={geo.cyl} material={mats.collar} position={pos} quaternion={p.q} scale={[p.tube.w * 1.14, p.collarLen, p.tube.w * 1.14]} />
          ))}
        </group>
      ))}
      {c.nodes.map((n, i) => (
        <group key={i} position={toWorld(n)} scale={n[3] * UNIT}>
          <mesh geometry={geo.sphere} material={mats.back} renderOrder={1} />
          <mesh geometry={geo.sphere} material={mats.body} renderOrder={2} />
          {/* Counter-rotated every frame so the light stays put while the cluster turns. */}
          <group ref={onHighlight}>
            {/* Caustic: light focused through the sphere, a soft glow lower right inside. */}
            <mesh geometry={geo.plane} material={mats.glow} position={[0.3, -0.38, 0.2]} scale={[1.0, 0.85, 1]} renderOrder={3} />
            {/* Window highlight upper left, and a small sparkle. */}
            <mesh geometry={geo.plane} material={mats.hi} position={[-0.38, 0.42, 0.8]} rotation={[0, 0, 0.75]} scale={[0.5, 0.2, 1]} renderOrder={3} />
            <mesh geometry={geo.plane} material={mats.hi} position={[-0.62, 0.1, 0.78]} scale={[0.13, 0.13, 1]} renderOrder={3} />
          </group>
        </group>
      ))}
    </>
  )
}

export function Molecules3D({ device, page = false }: { device: DeviceProfile; page?: boolean }) {
  const layout = useStore(layoutStore)
  const camera = useThree((s) => s.camera) as PerspectiveCamera
  const scene = useThree((s) => s.scene)
  const size = useThree((s) => s.size)
  const groups = useRef<(Group | null)[]>([])
  const anim = useRef({ t: 0, fade: 0 })
  const rim = useMemo(() => ({ body: { value: LIGHT.rim }, tube: { value: LIGHT.rim * 0.8 } }), [])

  const geo = useMemo<Geo>(() => {
    const seg = device.mobile ? 36 : 56
    return {
      sphere: new SphereGeometry(1, seg, Math.round(seg * 0.75)),
      cyl: new CylinderGeometry(1, 1, 1, Math.round(seg / 2), 1, true),
      plane: new PlaneGeometry(1, 1),
    }
  }, [device.mobile])

  const mats = useMemo<Mats>(() => {
    const glass = { metalness: 0, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, depthWrite: false }
    const spot = softSpot()
    const add = { transparent: true, depthWrite: false, blending: AdditiveBlending, fog: false, map: spot }
    return {
      body: withRim(new MeshPhysicalMaterial({ ...glass, color: 0xf6fbfe, opacity: LIGHT.body, envMapIntensity: 2.4 }), rim.body, 2.2),
      back: new MeshPhysicalMaterial({ ...glass, color: 0x4f86b0, opacity: LIGHT.back, side: BackSide, envMapIntensity: 1.2 }),
      tube: withRim(new MeshPhysicalMaterial({ ...glass, color: 0xe4f0f7, opacity: LIGHT.tube, envMapIntensity: 2.2 }), rim.tube, 1.6),
      collar: new MeshPhysicalMaterial({ ...glass, color: 0x9dbdd3, opacity: LIGHT.collar, metalness: 0.7, roughness: 0.14, envMapIntensity: 1.8 }),
      glow: new MeshBasicMaterial({ ...add, color: 0xb9d9ee, opacity: LIGHT.glow }),
      hi: new MeshBasicMaterial({ ...add, color: 0xffffff, opacity: LIGHT.hi }),
    }
  }, [rim])

  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => g.dispose())
      mats.hi.map?.dispose()
      Object.values(mats).forEach((m: Material) => m.dispose())
    },
    [geo, mats],
  )

  // Fog: starts just behind the box (camera z 10, box near z 0), so only the background is affected.
  useEffect(() => {
    const dark = matchMedia('(prefers-color-scheme: dark)').matches
    scene.fog = new Fog((dark ? FOG.lightDark : FOG.light).clone(), 14, 38)
    return () => {
      scene.fog = null
    }
  }, [scene])

  const anchors = page && layout === 'phone' ? PAGE_PHONE : ANCHORS[layout]
  // Highlight groups per cluster, rebuilt with the layout so removed clusters are dropped.
  const highlights = useMemo(() => anchors.map(() => new Set<Group>()), [anchors])

  // Base world position for each anchor: the screen point pushed back to its depth.
  const bases = useMemo(() => {
    const cam = camera.clone()
    cam.clearViewOffset()
    cam.aspect = size.width / size.height
    cam.updateProjectionMatrix()
    cam.updateMatrixWorld()
    return anchors.map((a) => {
      const dir = new Vector3(a.nx, a.ny, 0.5).unproject(cam).sub(cam.position).normalize()
      const t = (a.z - cam.position.z) / dir.z
      const pos = cam.position.clone().addScaledVector(dir, t)
      const dist = cam.position.distanceTo(pos)
      // World units per CSS pixel at this depth, for scroll drift.
      const perPx = (2 * Math.tan(MathUtils.degToRad(cam.fov / 2)) * dist) / size.height
      return { pos, perPx, depthFactor: dist / 10 }
    })
  }, [anchors, camera, size.width, size.height])

  const inv = useMemo(() => new Quaternion(), [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1)
    const still = device.reduceMotion
    const a = anim.current
    if (!still) a.t += dt * S.idle
    const scroll = still ? 0 : window.scrollY

    // Fade toward faint glass on the navy part of the page.
    const deep = deepStore.get()
    a.fade = approach(a.fade, deep ? 1 : 0, 0.06, dt)
    const k = (key: keyof Strengths) => MathUtils.lerp(LIGHT[key], DEEP[key], a.fade)
    mats.body.opacity = k('body')
    mats.back.opacity = k('back')
    mats.tube.opacity = k('tube')
    mats.collar.opacity = k('collar')
    mats.glow.opacity = k('glow')
    mats.hi.opacity = k('hi')
    rim.body.value = k('rim')
    rim.tube.value = k('rim') * 0.8
    if (scene.fog instanceof Fog) {
      const dark = matchMedia('(prefers-color-scheme: dark)').matches
      scene.fog.color.copy(dark ? FOG.lightDark : FOG.light).lerp(dark ? FOG.deepDark : FOG.deep, a.fade)
    }

    anchors.forEach((an, i) => {
      const g = groups.current[i]
      const b = bases[i]
      if (!g || !b) return
      const bob = Math.sin(a.t * 0.7 + i * 1.7) * 0.12 * b.depthFactor
      g.position.set(
        b.pos.x + pointer.x * 0.2 * b.depthFactor,
        b.pos.y + scroll * an.drift * b.perPx - pointer.y * 0.12 * b.depthFactor + bob,
        b.pos.z,
      )
      g.rotation.set(
        an.rx + scroll * 0.00025 + Math.sin(a.t * 0.4 + i) * 0.05,
        an.ry + a.t * an.spin + scroll * 0.0004 * Math.sign(an.spin),
        an.rz,
      )
      g.scale.setScalar(an.scale)
      // Keep highlights facing the light: undo the cluster rotation.
      inv.copy(g.quaternion).invert()
      highlights[i]?.forEach((h) => h.quaternion.copy(inv))
    })
  })

  return (
    <>
      {anchors.map((an, i) => {
        const set = highlights[i]
        return (
          <group
            key={`${layout}-${i}`}
            ref={(g) => {
              groups.current[i] = g
            }}
          >
            <ClusterMesh
              c={CLUSTERS[an.id]}
              mats={mats}
              geo={geo}
              onHighlight={(h) => {
                if (h) set.add(h)
              }}
            />
          </group>
        )
      })}
    </>
  )
}
