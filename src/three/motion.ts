import { gsap, ScrollTrigger } from '../lib/gsap'
import { MQ, type Kind } from '../lib/layout'
import { prefersReducedMotion } from '../lib/device'
import { KEYFRAMES } from './keyframes'
import { S, sel, view, viewer, type ViewerState } from './state'

/**
 * One scrubbed tween per section moves the pose from the previous section's keyframe
 * to this one's while the section's top travels from the bottom of the screen to 20%.
 */
export function bindScroll(invalidate: () => void): () => void {
  const reduce = prefersReducedMotion()
  const mm = gsap.matchMedia()
  mm.add({ desktop: MQ.desktop, compact: `${MQ.phone}, ${MQ.landscape}` }, (ctx) => {
    const kind: Kind = ctx.conditions?.desktop ? 'desktop' : 'compact'
    const K = KEYFRAMES[kind]
    Object.assign(S, K[0])
    const sections = gsap.utils.toArray<HTMLElement>('main > section')
    sections.forEach((section, i) => {
      if (i === 0 || !K[i]) return
      gsap.fromTo(S, { ...K[i - 1] }, {
        ...K[i],
        ease: 'power1.inOut',
        immediateRender: false,
        onUpdate: invalidate,
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'top 20%', scrub: reduce ? true : 1 },
      })
    })
    // Leaving the product viewer closes the box.
    ScrollTrigger.create({
      trigger: '#products',
      start: 'top 60%',
      end: 'bottom 40%',
      onLeave: () => viewer.setOpen(false),
      onLeaveBack: () => viewer.setOpen(false),
    })
    invalidate()
  })
  return () => mm.revert()
}

const weights = (i: number) => ({ w0: +(i === 0), w1: +(i === 1), w2: +(i === 2) })

/** Animate the 3D product viewer toward the UI state: close → switch → reopen when needed. */
export function bindViewer(invalidate: () => void): () => void {
  const pace = prefersReducedMotion() ? 0.35 : 1
  const init = viewer.get()
  Object.assign(sel, weights(init.selected))
  view.car = init.selected
  view.open = init.open ? 1 : 0

  let tl: gsap.core.Timeline | null = null
  const unsubscribe = viewer.subscribe((next: ViewerState, prev: ViewerState) => {
    tl?.kill()
    tl = gsap.timeline({ defaults: { ease: 'power3.inOut' }, onUpdate: invalidate })
    if (next.selected !== prev.selected) {
      if (view.open > 0.001) tl.to(view, { open: 0, duration: 0.8 * pace })
      tl.add(() => {
        view.spinT = 0
      })
      tl.to(sel, { ...weights(next.selected), duration: 0.9 * pace })
      tl.to(view, { car: next.selected, duration: 0.9 * pace }, '<')
      if (next.open) tl.to(view, { open: 1, duration: 1.2 * pace })
    } else {
      tl.to(view, { open: next.open ? 1 : 0, duration: 1.3 * pace })
    }
  })
  return () => {
    tl?.kill()
    unsubscribe()
  }
}
