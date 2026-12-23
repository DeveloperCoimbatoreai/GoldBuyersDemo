import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Crown, Gem, HeartHandshake, Sparkles } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const BOUTIQUE_HIGHLIGHTS = [
  {
    number: '01',
    icon: Gem,
    title: 'Fine Gold Jewellery',
    description:
      'Timeless heirloom necklaces, chains, bangles, earrings, and rings crafted for enduring radiance across generations.',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Premium Gold Covering',
    description:
      'High-finish, authentic gold-look covering jewellery and bridal sets designed for effortless everyday and festive elegance.',
  },
  {
    number: '03',
    icon: Crown,
    title: 'Bridal & Festive Sets',
    description:
      'Curated South Indian temple harams, kasu malas, and complete wedding ensembles crafted for grand celebrations.',
  },
  {
    number: '04',
    icon: HeartHandshake,
    title: 'Personalised Boutique Care',
    description:
      'Warm, attentive styling guidance in Coimbatore to help you select pieces that suit every occasion and budget.',
  },
]

const SHOWCASE_CARDS = [
  {
    image: '/images/brand-intro.jpg',
    alt: 'Fine handcrafted gold necklaces, bangles, and earrings at Rani Gold Covering Coimbatore',
    tag: 'Fine Gold Collections',
    meta: 'Heirloom & Everyday Wear',
    caption:
      'Luminous gold ornaments crafted with clean proportions and lasting wearability for generations.',
  },
  {
    image: '/images/cat-traditional.jpg',
    alt: 'Premium South Indian gold covering temple haram and traditional bridal jewellery',
    tag: 'Premium Gold Covering',
    meta: 'Bridal & Temple Finish',
    caption:
      'Exquisite gold-covering bridal harams, antique temple sets, and festive ornaments with rich gold-like lustre.',
  },
]

export function BrandIntro() {
  const pinSectionRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const showcaseRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const pinEl = pinSectionRef.current
    const viewportEl = viewportRef.current
    const trackEl = trackRef.current
    if (!pinEl || !viewportEl || !trackEl) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const motionCtx = gsap.context(() => {
      const getTravelDistance = () =>
        Math.max(trackEl.scrollWidth - viewportEl.clientWidth, 0)

      // Horizontal scrubbed track: scrolls Right -> Left on scroll down, Left -> Right on scroll up
      gsap.to(trackEl, {
        x: () => -getTravelDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinEl,
          start: 'top 14%',
          end: () => `+=${Math.max(getTravelDistance() * 1.15, 360)}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })

      // Subtle scrubbed reveal for the 2 editorial showcase cards below
      if (showcaseRef.current) {
        const showcaseItems = gsap.utils.toArray<HTMLElement>(
          '[data-showcase-card]',
          showcaseRef.current,
        )
        gsap.set(showcaseItems, { autoAlpha: 0, y: 36, scale: 0.97 })
        gsap.to(showcaseItems, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: showcaseRef.current,
            start: 'top 84%',
            end: 'top 30%',
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
      }
    }, pinSectionRef)

    return () => {
      motionCtx.revert()
    }
  }, [])

  return (
    <section
      id="services"
      className="relative bg-[#F8F5EC] py-24 md:py-36 text-[#211A12]"
      aria-labelledby="boutique-intro-heading"
    >
      {/* Pinned Horizontal Card Track Container */}
      <div ref={pinSectionRef} className="rj-container">
        {/* Balanced Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#C5A15A]/25 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#9C762E]">
              <span className="h-px w-8 bg-[#C5A15A]" />
              Rani Gold Covering &middot; Coimbatore
            </p>

            <h2
              id="boutique-intro-heading"
              className="font-serif text-4xl font-normal leading-[1.12] text-[#211A12] sm:text-5xl lg:text-[3.3rem]"
            >
              Fine Gold &amp;{' '}
              <span className="italic text-[#9C762E]">
                Premium Covering Jewellery
              </span>
            </h2>
          </div>

          <div className="max-w-md lg:text-right">
            <p className="text-sm leading-relaxed text-[#211A12]/75 sm:text-base">
              An exclusive destination for fine gold ornaments and high-finish
              gold covering jewellery — uniting South Indian heritage with
              modern grace.
            </p>
            <a
              href="#collections"
              className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9C762E] transition-colors hover:text-[#211A12]"
            >
              Explore Collections
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Horizontal Scroll Viewport (Right -> Left on scroll down, Left -> Right on scroll up) */}
        <div ref={viewportRef} className="mt-14 overflow-hidden py-8">
          <div
            ref={trackRef}
            className="flex w-max gap-8 sm:gap-10 px-2 will-change-transform"
          >
            {BOUTIQUE_HIGHLIGHTS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="group flex min-h-[320px] sm:min-h-[370px] w-[86vw] sm:w-[500px] lg:w-[580px] shrink-0 flex-col justify-between rounded-sm border border-[#C5A15A]/25 bg-[#FFFDF7] p-10 sm:p-14 shadow-[0_16px_40px_-14px_rgba(33,26,18,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15A]/60 hover:shadow-[0_26px_54px_-16px_rgba(33,26,18,0.22)]"
                >
                  <div>
                    <div className="mb-7 flex items-center justify-between">
                      <div className="flex h-13 w-13 items-center justify-center border border-[#C5A15A]/35 bg-[#F8F5EC] text-[#9C762E] transition-colors duration-300 group-hover:bg-[#C5A15A] group-hover:text-[#171512]">
                        <Icon className="h-6 w-6 stroke-[1.5]" />
                      </div>
                      <span className="font-sans text-xs font-medium tracking-[0.28em] text-[#C5A15A]">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl font-normal text-[#211A12] sm:text-[2.1rem]">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-[1.85] text-[#211A12]/75 sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[#C5A15A]/20 pt-4 text-[10px] font-medium uppercase tracking-[0.26em] text-[#9C762E]/80">
                    Rani Gold Covering &middot; Coimbatore
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* 2 Side-by-Side Elevated Editorial Showcase Cards */}
      <div ref={showcaseRef} className="rj-container mt-20 md:mt-28 grid grid-cols-1 gap-10 md:grid-cols-2">
        {SHOWCASE_CARDS.map((card) => (
          <div
            key={card.tag}
            data-showcase-card
            className="group overflow-hidden rounded-sm border border-[#C5A15A]/20 bg-[#FFFDF7] p-3.5 shadow-[0_14px_36px_-12px_rgba(33,26,18,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15A]/50 hover:shadow-[0_24px_48px_-14px_rgba(33,26,18,0.22)] sm:p-4 will-change-transform"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#211A12]">
              <img
                src={card.image}
                alt={card.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="px-1.5 pt-4 pb-1">
              <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#9C762E]">
                <span>{card.tag}</span>
                <span className="text-[#211A12]/45">{card.meta}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#211A12]/72">
                {card.caption}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
