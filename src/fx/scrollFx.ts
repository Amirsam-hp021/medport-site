import { gsap, ScrollTrigger } from '../lib/gsap'
import { MQ } from '../lib/layout'
import { deepStore } from '../three/state'

/**
 * Page-level scroll effects that work with or without WebGL:
 * - navy background from the company section to the end of the page
 * - on phones, each text card fades as it scrolls up into the 3D area
 */
export function initScrollFx(): () => void {
  const deep = ScrollTrigger.create({
    trigger: '#company',
    start: 'top 55%',
    endTrigger: '.site-footer',
    end: 'bottom top',
    onToggle: (self) => {
      document.body.classList.toggle('is-deep', self.isActive)
      deepStore.set(self.isActive)
    },
  })

  const mm = gsap.matchMedia()
  mm.add(MQ.phone, () => {
    const sections = gsap.utils.toArray<HTMLElement>('main > section')
    // The last section is followed only by the footer, so its card never leaves.
    sections.slice(0, -1).forEach((section) => {
      const card = section.querySelector('.copy')
      if (!card) return
      gsap.fromTo(card, { autoAlpha: 1 }, {
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'bottom bottom', end: 'bottom 50%', scrub: true },
      })
    })
  })

  return () => {
    deep.kill()
    mm.revert()
    document.body.classList.remove('is-deep')
  }
}
