import { createStore } from './store'
import { layoutStore } from './layout'

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
}

export interface DeviceProfile {
  /** Phone or tablet: lower DPR, smaller shadows, fewer segments. */
  mobile: boolean
  /** Few cores or little memory: glass without transmission. */
  weak: boolean
  reduceMotion: boolean
  parallax: boolean
  dprMax: number
  shadowSize: number
  segments: { lathe: number; label: number; cylinder: number }
}

export function deviceProfile(): DeviceProfile {
  const coarse = matchMedia('(pointer: coarse)').matches
  const mobile = coarse || layoutStore.get() !== 'desktop'
  const cores = navigator.hardwareConcurrency || 4
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
  const reduceMotion = prefersReducedMotion()
  return {
    mobile,
    weak: cores < 4 || memory < 4,
    reduceMotion,
    parallax: !mobile && !reduceMotion && matchMedia('(hover: hover) and (pointer: fine)').matches,
    dprMax: mobile ? 1.5 : 2,
    shadowSize: mobile ? 1024 : 2048,
    segments: mobile ? { lathe: 40, label: 56, cylinder: 28 } : { lathe: 72, label: 96, cylinder: 64 },
  }
}

/** 'loading' until the 3D scene has its textures; 'unavailable' shows the static image instead. */
export type GlStatus = 'idle' | 'loading' | 'ready' | 'unavailable'
export const glStatus = createStore<GlStatus>('idle')
