import { useEffect, useMemo } from 'react'
import {
  CylinderGeometry,
  LatheGeometry,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Vector2,
  type Group,
  type Material,
} from 'three'
import { STRENGTH_COLORS, VR, type Strength } from './constants'
import { texture } from './textures'
import type { DeviceProfile } from '../lib/device'

/** Label: 49.5 mm wrapped on an 11 mm radius ≈ 4.5 rad, centered on +z. */
const LABEL_ARC = 4.5
const HEIGHT = 1.0
/** The cap top sits a little above the glass; the group is centered on the whole vial. */
const CENTER = 0.55

const profile = [
  [0, 0], [VR - 0.025, 0], [VR, 0.025], [VR, 0.76], [VR - 0.015, 0.8], [0.2, 0.865],
  [0.165, 0.9], [0.165, 0.95], [0.198, 0.96], [0.198, HEIGHT], [0, HEIGHT],
].map(([x, y]) => new Vector2(x, y))

function glassMaterial(simple: boolean): Material {
  // Weak GPUs: plain see-through glass instead of the transmission pass.
  if (simple) {
    return new MeshPhysicalMaterial({
      color: 0xffffff, roughness: 0.08, metalness: 0, transparent: true, opacity: 0.3,
      clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.4, depthWrite: false,
    })
  }
  return new MeshPhysicalMaterial({
    color: 0xffffff, metalness: 0, roughness: 0.04, transmission: 1, thickness: 0.35, ior: 1.5,
    envMapIntensity: 1.2, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true,
  })
}

interface VialProps {
  strength: Strength
  device: DeviceProfile
  register: (g: Group | null) => void
}

/** 10R-style glass vial with freeze-dried cake, stopper, crimp, flip-off cap and wrap label. */
export function Vial({ strength, device, register }: VialProps) {
  const { lathe, label, cylinder } = device.segments
  const geo = useMemo(
    () => ({
      glass: new LatheGeometry(profile, lathe),
      cake: new CylinderGeometry(VR - 0.04, VR - 0.04, 0.12, cylinder),
      stopper: new CylinderGeometry(0.15, 0.15, 0.08, cylinder),
      crimp: new CylinderGeometry(0.207, 0.207, 0.12, cylinder),
      cap: new CylinderGeometry(0.212, 0.212, 0.065, cylinder),
      label: new CylinderGeometry(VR + 0.004, VR + 0.004, 0.4375, label, 1, true, -LABEL_ARC / 2, LABEL_ARC),
    }),
    [lathe, label, cylinder],
  )
  const mat = useMemo(
    () => ({
      glass: glassMaterial(device.weak),
      cake: new MeshStandardMaterial({ color: 0xf7f7f4, roughness: 0.95 }),
      stopper: new MeshStandardMaterial({ color: 0x9aa1ab, roughness: 0.7 }),
      crimp: new MeshStandardMaterial({ color: 0xd5dae1, metalness: 1, roughness: 0.28 }),
      cap: new MeshStandardMaterial({ color: STRENGTH_COLORS[strength].soft, roughness: 0.35, metalness: 0.05 }),
      label: new MeshStandardMaterial({ map: texture(strength, 'label'), roughness: 0.45 }),
    }),
    [strength, device.weak],
  )

  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => g.dispose())
      Object.values(mat).forEach((m) => m.dispose())
    },
    [geo, mat],
  )

  return (
    <group ref={register}>
      <group position-y={-CENTER}>
        <mesh geometry={geo.glass} material={mat.glass} castShadow />
        <mesh geometry={geo.cake} material={mat.cake} position-y={0.085} />
        <mesh geometry={geo.stopper} material={mat.stopper} position-y={0.93} />
        <mesh geometry={geo.crimp} material={mat.crimp} position-y={0.985} />
        <mesh geometry={geo.cap} material={mat.cap} position-y={1.075} castShadow />
        <mesh geometry={geo.label} material={mat.label} position-y={0.4} />
      </group>
    </group>
  )
}
