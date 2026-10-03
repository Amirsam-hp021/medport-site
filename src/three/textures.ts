import { ImageLoader, RepeatWrapping, SRGBColorSpace, Texture } from 'three'
import { STRENGTHS, textureUrl, type Strength } from './constants'

const FACES = ['front', 'top', 'bottom', 'right', 'left', 'inside', 'label'] as const
type Face = (typeof FACES)[number]

const loader = new ImageLoader()
const cache = new Map<string, Texture>()
const pending = new Map<Strength, Promise<void>>()
let anisotropy = 1
let onTextureLoad: () => void = () => {}

/** Call once with the renderer's limits before any texture is requested. */
export function configureTextures(maxAnisotropy: number, onLoad: () => void) {
  anisotropy = maxAnisotropy
  onTextureLoad = onLoad
}

/** Returns the (possibly still loading) texture for a face; materials pick it up when it arrives. */
export function texture(k: Strength, face: Face): Texture {
  const url = textureUrl(k, face)
  let tex = cache.get(url)
  if (!tex) {
    tex = new Texture()
    tex.colorSpace = SRGBColorSpace
    tex.anisotropy = anisotropy
    if (face === 'inside') tex.wrapS = tex.wrapT = RepeatWrapping
    cache.set(url, tex)
  }
  return tex
}

/** Load every face of one strength into its textures. Resolves when all images have arrived. */
export function loadStrength(k: Strength): Promise<void> {
  let p = pending.get(k)
  if (!p) {
    p = Promise.all(
      FACES.map(
        (face) =>
          new Promise<void>((resolve) => {
            const tex = texture(k, face)
            loader.load(
              textureUrl(k, face),
              (image) => {
                tex.image = image
                tex.anisotropy = anisotropy
                tex.needsUpdate = true
                onTextureLoad()
                resolve()
              },
              undefined,
              () => resolve(), // a missing face renders untextured rather than blocking the page
            )
          }),
      ),
    ).then(() => undefined)
    pending.set(k, p)
  }
  return p
}

/** Hero box first (it gates the fade-in), then the other strengths in the background. */
export function preloadAll(): Promise<void> {
  const hero = loadStrength('500')
  hero.then(() => STRENGTHS.forEach((k) => void loadStrength(k)))
  return hero
}
