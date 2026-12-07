import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PMREMGenerator, type DirectionalLight, type Group, type Mesh, type PerspectiveCamera, type ShadowMaterial } from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { gsap } from '../lib/gsap'
import { deviceProfile, glStatus, type DeviceProfile } from '../lib/device'
import { kindOf, layoutStore } from '../lib/layout'
import { useStore } from '../lib/store'
import { Box } from './Box'
import { STRENGTHS } from './constants'
import { fitStage, lastRegion } from './fit'
import { bindScroll, bindViewer } from './motion'
import { poseScene, refs, sceneReady } from './pose'
import { deepStore, pointer, S, selWeights, setRenderCallback, view } from './state'
import { configureTextures, preloadAll } from './textures'
import { Vial } from './Vial'
import { Molecules3D } from './Molecules3D'

const GROUND_SHADOW = 0.12
/** Floor shadow: hidden in the navy part of the page and on phones, where it reads as a hard line. */
const groundOpacity = () => (deepStore.get() || layoutStore.get() === 'phone' ? 0 : GROUND_SHADOW)

/** Approach `target` at a frame-rate independent rate (`rate` = fraction per 60 fps frame). */
const approach = (value: number, target: number, rate: number, dt: number) =>
  value + (target - value) * (1 - Math.pow(1 - rate, dt * 60))

export function Environment() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pmrem = new PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const env = pmrem.fromScene(room, 0.04).texture
    scene.environment = env
    return () => {
      scene.environment = null
      env.dispose()
      room.dispose()
      pmrem.dispose()
    }
  }, [gl, scene])
  return null
}

export function KeyLight({ shadowSize }: { shadowSize: number }) {
  const ref = useRef<DirectionalLight>(null)
  useLayoutEffect(() => {
    const light = ref.current!
    const cam = light.shadow.camera
    Object.assign(cam, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 25 })
    cam.updateProjectionMatrix()
    light.shadow.mapSize.set(shadowSize, shadowSize)
    light.shadow.bias = -0.0006
  }, [shadowSize])
  // Intensities ×π: three.js now uses physical light units (the prototype used legacy ones).
  return <directionalLight ref={ref} position={[3, 7, 5]} intensity={0.9 * Math.PI} castShadow />
}

/**
 * Phone layout: the stage is sized to fit above the TALLEST text card, so above shorter cards there is
 * extra room. This returns how far (CSS px) to move the picture down so the box sits centered in the
 * free space above the card that is on screen now. Size never changes, only the vertical position.
 */
function phoneShiftTarget(): number {
  if (!lastRegion) return 0
  const vh = window.innerHeight
  const sections = document.querySelectorAll<HTMLElement>('main > section')
  let card: HTMLElement | null = null
  for (const s of sections) {
    if (s.getBoundingClientRect().top <= vh * 0.6) card = s.querySelector<HTMLElement>('.copy')
  }
  if (!card) return 0
  const probe = document.getElementById('vp-probe')
  const svh = probe ? probe.getBoundingClientRect().height : vh
  const safeBottom = probe ? parseFloat(getComputedStyle(probe).paddingBottom) || 0 : 0
  const freeBottom = svh - safeBottom - 16 - card.offsetHeight - 12
  return Math.max(0, (freeBottom - lastRegion.bottom) / 2)
}

/** Poses the scene every rendered frame and keeps rendering only while something moves. */
function Rig({ device }: { device: DeviceProfile }) {
  const layout = useStore(layoutStore)
  const shift = useRef({ y: 0 })
  useFrame((state, delta) => {
    if (!sceneReady()) return
    const dt = Math.min(delta, 0.1)
    const kind = kindOf(layout)
    if (!device.parallax) pointer.tx = pointer.ty = 0
    pointer.x = approach(pointer.x, pointer.tx, 0.05, dt)
    pointer.y = approach(pointer.y, pointer.ty, 0.05, dt)
    view.spin = approach(view.spin, view.spinT, 0.12, dt)
    if (!view.dragging) view.drag = approach(view.drag, 0, 0.15, dt)

    const idle = device.reduceMotion ? 0 : S.idle
    const float = Math.sin(state.clock.elapsedTime * 1.1) * 0.035 * idle
    poseScene({ S, sel: selWeights(), open: view.open, spin: view.spin, car: view.car + view.drag, float, kind })
    refs.stage!.rotation.set(pointer.y * 0.05, pointer.x * 0.1, 0)

    const target = layout === 'phone' ? phoneShiftTarget() : 0
    shift.current.y = approach(shift.current.y, target, device.reduceMotion ? 1 : 0.12, dt)
    const cam = state.camera as PerspectiveCamera
    const { width: w, height: h } = state.size
    if (Math.abs(shift.current.y) > 0.25) cam.setViewOffset(w, h, 0, -shift.current.y, w, h)
    else if (cam.view?.enabled) cam.clearViewOffset()

    const moving =
      idle > 0.001 ||
      Math.abs(pointer.tx - pointer.x) > 1e-4 ||
      Math.abs(pointer.ty - pointer.y) > 1e-4 ||
      Math.abs(view.spinT - view.spin) > 1e-4 ||
      Math.abs(view.drag) > 1e-4 ||
      Math.abs(target - shift.current.y) > 0.25
    if (moving && !document.hidden) state.invalidate()
  })
  return null
}

/** Refit the stage to the free screen area whenever size, layout or text cards change. */
function Fitter() {
  const camera = useThree((s) => s.camera) as PerspectiveCamera
  const size = useThree((s) => s.size)
  const invalidate = useThree((s) => s.invalidate)
  const layout = useStore(layoutStore)
  useEffect(() => {
    let raf = 0
    const run = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        fitStage(camera, size.width, size.height, layout)
        invalidate()
      })
    }
    run()
    document.fonts?.ready.then(run)
    const cards = new ResizeObserver(run)
    document.querySelectorAll('main .copy').forEach((el) => cards.observe(el))
    return () => {
      cancelAnimationFrame(raf)
      cards.disconnect()
    }
  }, [camera, size.width, size.height, layout, invalidate])
  return null
}

function World({ device, onReady }: { device: DeviceProfile; onReady: () => void }) {
  const gl = useThree((s) => s.gl)
  const scene = useThree((s) => s.scene)
  const camera = useThree((s) => s.camera)
  const invalidate = useThree((s) => s.invalidate)
  const ground = useRef<Mesh>(null)

  // Hook the shared state up to this canvas: render requests, scroll keyframes, product viewer.
  useEffect(() => {
    setRenderCallback(invalidate)
    configureTextures(gl.capabilities.getMaxAnisotropy(), invalidate)
    let alive = true
    preloadAll().then(() => {
      if (!alive) return
      // Compile every shader (box, glass, molecules) before the fade-in, so the first frames don't stall.
      gl.compile(scene, camera)
      invalidate()
      requestAnimationFrame(onReady)
    })
    const unbindScroll = bindScroll(invalidate)
    const unbindViewer = bindViewer(invalidate)
    const fadeGround = () => {
      const mat = ground.current?.material as ShadowMaterial | undefined
      if (mat) gsap.to(mat, { opacity: groundOpacity(), duration: 0.8, onUpdate: invalidate })
    }
    const unbindDeep = deepStore.subscribe(fadeGround)
    const unbindLayout = layoutStore.subscribe(fadeGround)
    const onPointer = (e: PointerEvent) => {
      if (!device.parallax) return
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
      invalidate()
    }
    const onVisible = () => !document.hidden && invalidate()
    // Phone re-centering and the background molecules both follow the scroll position.
    const onScroll = () => invalidate()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      alive = false
      setRenderCallback(() => {})
      unbindScroll()
      unbindViewer()
      unbindDeep()
      unbindLayout()
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [gl, scene, camera, invalidate, device, onReady])

  const vialRefs = useMemo(
    () => ({
      hero: (g: Group | null) => {
        refs.vial = g
      },
      show: STRENGTHS.map((_, i) => (g: Group | null) => {
        refs.showVials[i] = g
      }),
    }),
    [],
  )

  return (
    <>
      <Environment />
      <KeyLight shadowSize={device.shadowSize} />
      <hemisphereLight args={[0xffffff, 0xc4d2de, 0.35 * Math.PI]} />
      <group
        ref={(g) => {
          refs.stage = g
        }}
      >
        <mesh ref={ground} rotation-x={-Math.PI / 2} position-y={-1.35} receiveShadow>
          <planeGeometry args={[40, 40]} />
          {/* No depth write: the invisible floor must not hide the background molecules behind it. */}
          <shadowMaterial transparent depthWrite={false} opacity={groundOpacity()} />
        </mesh>
        {STRENGTHS.map((k, i) => (
          <Box key={k} strength={k} index={i} />
        ))}
        <Vial strength="500" device={device} register={vialRefs.hero} />
        {STRENGTHS.map((k, i) => (
          <Vial key={k} strength={k} device={device} register={vialRefs.show[i]} />
        ))}
      </group>
      {/* Outside the stage: not fitted, not rotated with the box parallax. */}
      <Molecules3D device={device} />
      <Rig device={device} />
      <Fitter />
    </>
  )
}

/** Fixed full-screen WebGL layer behind the page. Lazy-loaded after first paint. */
export default function Scene() {
  const device = useMemo(deviceProfile, [])
  const [ready, setReady] = useState(false)
  const onReady = useMemo(
    () => () => {
      setReady(true)
      glStatus.set('ready')
    },
    [],
  )

  return (
    <div className={`gl-layer${ready ? ' is-ready' : ''}`} aria-hidden="true">
      <Canvas
        frameloop="demand"
        dpr={[1, device.dprMax]}
        shadows
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ fov: 30, near: 0.1, far: 100, position: [0, 0.35, 10] }}
        onCreated={({ gl, camera }) => {
          gl.toneMappingExposure = 1.25
          gl.setClearColor(0x000000, 0)
          camera.lookAt(0, 0, 0)
        }}
      >
        <World device={device} onReady={onReady} />
      </Canvas>
    </div>
  )
}
