import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
// Mobile address bars resize the viewport while scrolling; don't recompute triggers for that.
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger }
