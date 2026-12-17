import { useEffect, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { deviceProfile, glStatus, type DeviceProfile } from '../lib/device'
import { Molecules3D } from './Molecules3D'
import { Environment, KeyLight } from './Scene'
import { pointer } from './state'

const approach = (value: number, target: number, rate: number, dt: number) =>
  value + (target - value) * (1 - Math.pow(1 - rate, dt * 60))

/** Mouse parallax for the molecules (the home page does this in its Rig). */
function Pointer({ device }: { device: DeviceProfile }) {
  useEffect(() => {
    if (!device.parallax) return
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [device.parallax])
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1)
    pointer.x = approach(pointer.x, pointer.tx, 0.05, dt)
    pointer.y = approach(pointer.y, pointer.ty, 0.05, dt)
  })
  return null
}

/**
 * About page background: only the glass molecules, no product box, so it loads light.
 * Animates continuously unless the visitor prefers reduced motion.
 */
export default function AboutScene() {
  const device = useMemo(deviceProfile, [])
  const [ready, setReady] = useState(false)
  return (
    <div className={`gl-layer${ready ? ' is-ready' : ''}`} aria-hidden="true">
      <Canvas
        frameloop={device.reduceMotion ? 'demand' : 'always'}
        dpr={[1, device.dprMax]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ fov: 30, near: 0.1, far: 100, position: [0, 0.35, 10] }}
        onCreated={({ gl, camera, scene }) => {
          gl.toneMappingExposure = 1.25
          gl.setClearColor(0x000000, 0)
          camera.lookAt(0, 0, 0)
          requestAnimationFrame(() => {
            gl.compile(scene, camera)
            setReady(true)
            glStatus.set('ready')
          })
        }}
      >
        <Environment />
        <KeyLight shadowSize={512} />
        <hemisphereLight args={[0xffffff, 0xc4d2de, 0.35 * Math.PI]} />
        <Molecules3D device={device} page />
        <Pointer device={device} />
      </Canvas>
    </div>
  )
}
