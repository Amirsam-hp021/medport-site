import { createStore } from './store'

/**
 * Three layouts. The same queries are repeated in global.css – keep them in sync.
 * - desktop:   text column on the left, 3D on the right
 * - phone:     3D in the top part of the screen, text in a bottom card (portrait phones, tablets)
 * - landscape: phone on its side – text left, 3D right, compact controls
 */
export type Layout = 'desktop' | 'phone' | 'landscape'
/** Keyframe set: desktop uses the wide product row, phone + landscape use the one-box carousel. */
export type Kind = 'desktop' | 'compact'

export const MQ = {
  desktop: '(min-width: 861px) and (min-height: 501px)',
  phone: '(max-width: 860px) and (orientation: portrait), (max-width: 860px) and (min-height: 501px)',
  landscape: '(orientation: landscape) and (max-height: 500px)',
} as const

export const kindOf = (layout: Layout): Kind => (layout === 'desktop' ? 'desktop' : 'compact')

function readLayout(): Layout {
  if (matchMedia(MQ.landscape).matches) return 'landscape'
  if (matchMedia(MQ.phone).matches) return 'phone'
  return 'desktop'
}

export const layoutStore = createStore<Layout>(readLayout())
Object.values(MQ).forEach((q) => matchMedia(q).addEventListener('change', () => layoutStore.set(readLayout())))

export interface Region {
  left: number
  right: number
  top: number
  bottom: number
}

const px = (v: string) => parseFloat(v) || 0

/**
 * Screen area (CSS px, relative to the fixed canvas) the 3D stage must fit into,
 * measured from the real DOM so it follows the text cards and safe areas.
 */
export function measureRegion(layout: Layout, width: number): Region {
  const probe = document.getElementById('vp-probe')
  const ps = probe ? getComputedStyle(probe) : null
  const svh = probe ? probe.getBoundingClientRect().height : window.innerHeight
  const safe = {
    top: ps ? px(ps.paddingTop) : 0,
    right: ps ? px(ps.paddingRight) : 0,
    bottom: ps ? px(ps.paddingBottom) : 0,
  }
  const header = document.querySelector('.site-header .bar')?.getBoundingClientRect().height ?? 64
  const cards = [...document.querySelectorAll<HTMLElement>('main .copy')]

  if (layout === 'phone') {
    const tallest = Math.max(0, ...cards.map((c) => c.offsetHeight))
    const top = safe.top + header + 4
    const minBottom = top + svh * 0.38
    const bottom = Math.max(minBottom, svh - safe.bottom - 16 - tallest - 12)
    return { left: 12, right: width - 12, top, bottom }
  }

  // The wordmark may overflow its card (nowrap), so measure its real text width too.
  const wordmark = document.querySelector<HTMLElement>('.wordmark')
  const wordmarkRight = wordmark ? wordmark.getBoundingClientRect().left + wordmark.scrollWidth : 0
  const textRight = Math.max(wordmarkRight, ...cards.map((c) => c.getBoundingClientRect().right))
  if (layout === 'landscape') {
    return {
      left: Math.max(textRight + 12, width * 0.5),
      right: width - 12 - safe.right,
      top: safe.top + header + 4,
      bottom: svh - 8 - safe.bottom,
    }
  }
  const padX = Math.min(Math.max(20, width * 0.06), 104)
  return {
    left: Math.max(textRight + 32, width * 0.36),
    right: width - Math.max(24, padX * 0.5),
    top: header + 16,
    bottom: svh - 32,
  }
}
