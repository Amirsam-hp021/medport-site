import { useEffect, useMemo } from 'react'
import { BackSide, BoxGeometry, FrontSide, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, type Texture } from 'three'
import { D, H, W, type Strength } from './constants'
import { refs } from './pose'
import { texture } from './textures'

const paper = (map: Texture) => new MeshStandardMaterial({ map, roughness: 0.55, metalness: 0, envMapIntensity: 0.7 })
const lining = (map: Texture, back: boolean) =>
  new MeshStandardMaterial({ map, roughness: 0.85, side: back ? BackSide : FrontSide })

/**
 * Folding carton. Outer box faces [+x, -x, +y, -y, +z, -z]; the +x end is a separate
 * flap hinged on its top edge (pivot rotation.z 0 → FLAP_OPEN). Inside is lined with the pattern.
 */
export function Box({ strength, index }: { strength: Strength; index: number }) {
  const geo = useMemo(
    () => ({
      outer: new BoxGeometry(W, H, D),
      inner: new BoxGeometry(W - 0.012, H - 0.012, D - 0.012),
      flap: new PlaneGeometry(D, H),
    }),
    [],
  )
  const mat = useMemo(() => {
    const hidden = new MeshBasicMaterial({ visible: false })
    const front = paper(texture(strength, 'front'))
    const inside = texture(strength, 'inside')
    const inner = lining(inside, true)
    return {
      hidden,
      outer: [hidden, paper(texture(strength, 'left')), paper(texture(strength, 'top')), paper(texture(strength, 'bottom')), front, front],
      inner: [hidden, inner, inner, inner, inner, inner],
      flapOut: paper(texture(strength, 'right')),
      flapIn: lining(inside, false),
    }
  }, [strength])

  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => g.dispose())
      new Set([mat.hidden, ...mat.outer, ...mat.inner, mat.flapOut, mat.flapIn]).forEach((m) => m.dispose())
    },
    [geo, mat],
  )

  return (
    <group
      ref={(g) => {
        refs.boxes[index] = g
      }}
    >
      <mesh geometry={geo.outer} material={mat.outer} castShadow />
      <mesh geometry={geo.inner} material={mat.inner} />
      <group
        position={[W / 2, H / 2, 0]}
        ref={(g) => {
          refs.flaps[index] = g
        }}
      >
        <mesh geometry={geo.flap} material={mat.flapOut} rotation-y={Math.PI / 2} position-y={-H / 2} castShadow />
        <mesh geometry={geo.flap} material={mat.flapIn} rotation-y={-Math.PI / 2} position={[-0.003, -H / 2, 0]} />
      </group>
    </group>
  )
}
