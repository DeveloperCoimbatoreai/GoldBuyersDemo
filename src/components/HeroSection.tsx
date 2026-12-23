import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownRight, Sparkles } from 'lucide-react'
import type { ScrollState } from './three/GoldNecklaceModel'

gsap.registerPlugin(ScrollTrigger)

const HeroCanvas = lazy(() => import('./three/HeroCanvas'))

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

const NARRATIVE_BEATS = [
  {
    title: 'Bridal & Temple Grandeur',
    caption:
      'Hand-finished South Indian harams, chokers, and kasu malas crafted for weddings and festive occasions.',
  },
  {
    title: 'Intricate Filigree & Setting',
    caption:
      'Delicate lotus motifs, granulation beads, and crimson stone accents crafted with extraordinary detail.',
  },
  {
    title: 'Lasting Shine & Comfort',
    caption:
      'Lightweight, skin-friendly gold covering masterpieces made to be worn with effortless confidence.',
  },
]

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  const heroCopyRef = useRef<HTMLDivElement>(null)
  const beatRefs = useRef<(HTMLDivElement | null)[]>([])
  const scrollState = useRef<ScrollState>({ progress: 0 })
  const [webglReady, setWebglReady] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    setWebglReady(supportsWebGL())
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    // Group all GSAP animations & ScrollTrigger instances for clean revert() on HMR/unmount
    const motionCtx = gsap.context(() => {
      const beats = beatRefs.current.filter(Boolean) as HTMLDivElement[]

      // Initial state for narrative beats 2–4
      gsap.set(beats, {
        autoAlpha: 0,
        y: 28,
        x: () => (window.innerWidth < 768 ? 0 : 18),
      })

      // Master scrubbed timeline with dynamic travel distance, relative "<0.15" overlaps, and 0.8s inertia
      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 0.45 },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${window.innerHeight * (window.innerWidth < 768 ? 1.55 : 2.4)}`,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollState.current.progress = self.progress
          },
        },
      })

      // Hold Scene 01 briefly, then transition out Hero Copy while overlapping Beat 01 ("<0.15")
      tl.to({}, { duration: 0.25 })

      if (heroCopyRef.current) {
        tl.to(heroCopyRef.current, {
          autoAlpha: 0,
          y: -26,
          x: () => (window.innerWidth < 768 ? 0 : -24),
        })
      }

      beats.forEach((beat, idx) => {
        // Incoming beat starts slightly before outgoing beat finishes ("<0.15")
        tl.to(
          beat,
          {
            autoAlpha: 1,
            y: 0,
            x: 0,
          },
          '<0.15',
        )

        // Hold beat in view
        tl.to({}, { duration: 0.35 })

        // Transition out all beats except the final Scene 04 beat
        if (idx < beats.length - 1) {
          tl.to(beat, {
            autoAlpha: 0,
            y: -24,
            x: () => (window.innerWidth < 768 ? 0 : -20),
          })
        }
      })
    }, containerRef)

    return () => {
      motionCtx.revert()
    }
  }, [])

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[255vh] md:h-[340vh] w-full bg-[#171512] text-[#F8F5EC]"
      aria-label="Rani Gold Covering Hero Showcase"
    >
      {/* Sticky full-screen cinematic stage */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Subtle studio radial ambient glow — centered behind necklace on mobile, right-margin on desktop */}
        <div
          className="pointer-events-none absolute inset-0 md:hidden"
          style={{
            background:
              'radial-gradient(circle at 50% 53%, rgba(197, 161, 90, 0.22) 0%, rgba(33, 26, 18, 0.72) 42%, rgba(23, 21, 18, 1) 80%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 hidden md:block"
          style={{
            background:
              'radial-gradient(circle at 76% 46%, rgba(197, 161, 90, 0.18) 0%, rgba(33, 26, 18, 0.72) 42%, rgba(23, 21, 18, 1) 80%)',
          }}
        />

        {/* 3D Gold Necklace Canvas or Static Fallback */}
        <div className="absolute inset-0 z-10">
          {webglReady ? (
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center bg-[#171512]">
                  <div className="flex flex-col items-center gap-3 text-[#C5A15A]">
                    <Sparkles className="h-5 w-5 animate-pulse" />
                    <span className="text-[11px] uppercase tracking-[0.28em]">
                      Preparing Studio
                    </span>
                  </div>
                </div>
              }
            >
              <HeroCanvas scrollState={scrollState} reducedMotion={reducedMotion} />
            </Suspense>
          ) : (
            <img
              src="/images/hero-fallback.jpg"
              alt="Rani Gold Covering handcrafted fine gold and covering necklace"
              className="h-full w-full object-cover opacity-85"
            />
          )}
        </div>

        {/* Editorial Foreground Layer */}
        <div className="rj-container relative z-20 flex h-full flex-col justify-between pt-24 pb-8 sm:pt-28 md:pt-32 md:pb-12 pointer-events-none">
          {/* Scene 01 Main Hero Copy */}
          <div
            ref={heroCopyRef}
            className="flex flex-1 flex-col justify-between md:flex-none md:justify-start max-w-xl will-change-transform"
          >
            <div>
              <h1 className="font-serif text-[2.45rem] font-normal leading-[1.05] tracking-tight text-[#FFFDF7] sm:text-6xl lg:text-[4.5rem]">
                Timeless Gold &amp;
                <span className="block italic font-normal text-[#E5C97B]">
                  Covering Elegance.
                </span>
              </h1>
            </div>

            <div className="md:mt-6">
              <p className="max-w-md text-[13px] leading-relaxed text-[#F8F5EC]/80 sm:text-base">
                Discover exquisite fine gold ornaments and high-finish gold covering jewellery in Coimbatore — crafted for bridal grandeur, festive celebrations, and everyday grace.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4 pointer-events-auto">
                <a
                  href="#collections"
                  className="group inline-flex items-center justify-center gap-2 bg-[#C5A15A] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171512] transition-colors duration-300 hover:bg-[#D4AF37] sm:gap-3 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.2em]"
                >
                  <span>Explore</span>
                  <span className="hidden sm:inline">Collections</span>
                  <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 sm:h-4 sm:w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 border border-[#C5A15A]/60 bg-[#171512]/55 px-4 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F8F5EC] backdrop-blur-xs transition-colors duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37] sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.2em]"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>

          {/* Scrubbed Editorial Narrative Beats (Scenes 02–04) */}
          {NARRATIVE_BEATS.map((beat, idx) => (
            <div
              key={beat.title}
              ref={(node) => {
                beatRefs.current[idx] = node
              }}
              className="pointer-events-none absolute top-24 left-0 right-0 rj-container md:top-1/2 md:-translate-y-1/2 will-change-transform"
            >
              <div className="max-w-md">
                <p className="mb-2.5 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#C5A15A]">
                  <span className="h-px w-6 bg-[#C5A15A]/70" />
                  Rani Gold Covering
                </p>
                <h2 className="font-serif text-3xl font-normal text-[#FFFDF7] sm:text-4xl">
                  {beat.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F8F5EC]/75">
                  {beat.caption}
                </p>
              </div>
            </div>
          ))}

          {/* Subtle Bottom Scroll Hint */}
          <div className="flex items-end justify-end pt-5">
            <div className="hidden sm:flex items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-[#F8F5EC]/55">
              <span>Scroll to explore</span>
              <span className="h-4 w-px bg-[#C5A15A]/50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
