/** 1 unit = 40 mm. Box is 80.5 × 59.5 × 31 mm. */
export const W = 2.0125
export const H = 1.4875
export const D = 0.775
/** Vial body radius (11 mm). */
export const VR = 0.275
/** Flap angle when fully open (rad). */
export const FLAP_OPEN = 1.95

export const STRENGTHS = ['150', '300', '500'] as const
export type Strength = (typeof STRENGTHS)[number]

/** Soft colors for 3D and dots; dark colors for white text on color. Mirrored in global.css. */
export const STRENGTH_COLORS: Record<Strength, { soft: string; dark: string }> = {
  '150': { soft: '#D26096', dark: '#A9437A' },
  '300': { soft: '#5AA89C', dark: '#357A6E' },
  '500': { soft: '#608AA8', dark: '#4A7392' },
}

export const textureUrl = (k: Strength, face: 'front' | 'top' | 'bottom' | 'right' | 'left' | 'inside' | 'label') =>
  `${import.meta.env.BASE_URL}textures/${k}_${face}.jpg`
