import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Applies a scrubbed GSAP ScrollTrigger reveal timeline to a section's
 * `[data-reveal-header]` and `[data-reveal-card]` elements using:
 * - Dynamic travel distance (`invalidateOnRefresh: true`)
 * - Relative timeline offsets (`"<0.15"`)
 * - Scrubbed inertia (`scrub: 0.8`)
 * - `gsap.context()` cleanup (`motionCtx.revert()`)
 */
export function useSectionScrollReveal(sectionRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const motionCtx = gsap.context(() => {
      const headers = gsap.utils.toArray<HTMLElement>('[data-reveal-header]', el)
      const cards = gsap.utils.toArray<HTMLElement>('[data-reveal-card]', el)

      if (headers.length > 0) {
        gsap.set(headers, {
          autoAlpha: 0,
          y: () => (window.innerWidth < 768 ? 22 : 34),
        })
      }

      if (cards.length > 0) {
        gsap.set(cards, {
          autoAlpha: 0,
          y: () => (window.innerWidth < 768 ? 28 : 44),
          scale: 0.97,
        })
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', duration: 0.65 },
        scrollTrigger: {
          trigger: el,
          start: () => (window.innerWidth < 768 ? 'top 88%' : 'top 82%'),
          end: () => (window.innerWidth < 768 ? 'top 28%' : 'top 22%'),
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      })

      if (headers.length > 0) {
        tl.to(headers, {
          autoAlpha: 1,
          y: 0,
          stagger: 0.1,
        })
      }

      if (cards.length > 0) {
        tl.to(
          cards,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            stagger: 0.12,
          },
          headers.length > 0 ? '<0.15' : 0,
        )
      }
    }, sectionRef)

    return () => {
      motionCtx.revert()
    }
  }, [sectionRef])
}
