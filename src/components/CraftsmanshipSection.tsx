import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CRAFT_PILLARS = [
  {
    number: '01',
    tag: 'Signature Finish',
    title: 'Authentic Gold Finish',
    description:
      'Rich, luminous gold tones across both fine gold ornaments and premium micro-plated covering pieces — finished to mirror the unmistakable warmth of heirloom gold.',
  },
  {
    number: '02',
    tag: 'Traditional Artistry',
    title: 'South Indian Heritage Motifs',
    description:
      'Intricate temple, lotus, peacock, and filigree engravings inspired by enduring Coimbatore jewellery artistry, crafted with crisp symmetry.',
  },
  {
    number: '03',
    tag: 'Wearable Engineering',
    title: 'Comfort & Precision',
    description:
      'Balanced weight, smooth skin-friendly edges, and secure clasps engineered for effortless all-day bridal and festive wear.',
  },
  {
    number: '04',
    tag: 'Boutique Curation',
    title: 'Curated For Every Occasion',
    description:
      'From grand wedding harams and bridal covering sets to minimal everyday chains and earrings, tailored to every style and celebration.',
  },
]

const STICKY_TOP_CLASSES = [
  'top-[96px] md:top-[112px]',
  'top-[128px] md:top-[146px]',
  'top-[160px] md:top-[180px]',
  'top-[192px] md:top-[214px]',
]

export function CraftsmanshipSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const motionCtx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[]

      // As each lower card rides up over the card above it, gently scale & recess the upper card for layered deck depth
      cards.forEach((card, idx) => {
        const nextCard = cards[idx + 1]
        if (!nextCard) return

        gsap.to(card, {
          scale: () => (window.innerWidth < 768 ? 0.96 : 0.94),
          opacity: 0.72,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 78%',
            end: 'top 24%',
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
      })
    }, sectionRef)

    return () => {
      motionCtx.revert()
    }
  }, [])

  return (
    <section
      id="craftsmanship"
      ref={sectionRef}
      className="bg-[#211A12] py-20 md:py-28 text-[#F8F5EC]"
      aria-labelledby="craftsmanship-heading"
    >
      <div className="rj-container">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Sticky Editorial Header & Macro Craftsmanship Photograph */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A15A]">
              <span className="h-px w-8 bg-[#C5A15A]" />
              Signature Craftsmanship
            </p>

            <h2
              id="craftsmanship-heading"
              className="font-serif text-4xl font-normal leading-tight text-[#FFFDF7] sm:text-5xl"
            >
              Where Heritage Meets{' '}
              <span className="italic text-[#D4AF37]">Pure Artistry</span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F8F5EC]/75 sm:text-base">
              True elegance reveals itself up close — in the symmetry of every
              motif, the richness of the gold finish, and the timeless grace of
              every bridal and covering piece.
            </p>

            <div className="mt-8 rounded-sm border border-[#C5A15A]/30 bg-[#171512] p-3 shadow-[0_24px_54px_-18px_rgba(0,0,0,0.65)]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/images/craftsmanship.jpg"
                  alt="Macro close-up of fine gold filigree and granulation craftsmanship at Rani Gold Covering"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Stacking / Overlapping Layered Deck Cards */}
          <div className="lg:col-span-7 flex flex-col gap-10 md:gap-14 pb-10">
            {CRAFT_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.number}
                ref={(node) => {
                  cardRefs.current[idx] = node
                }}
                style={{ zIndex: idx + 1 }}
                className={`sticky ${STICKY_TOP_CLASSES[idx]} origin-top rounded-sm border border-[#C5A15A]/35 bg-[#19140E] p-7 sm:p-10 shadow-[0_-20px_48px_-14px_rgba(0,0,0,0.85),0_18px_40px_-14px_rgba(0,0,0,0.65)] will-change-transform`}
              >
                {/* Card Header Bar (remains visible when the next card rides up over it) */}
                <div className="flex items-center justify-between border-b border-[#C5A15A]/20 pb-4">
                  <span className="font-sans text-xs font-semibold tracking-[0.28em] text-[#D4AF37]">
                    {pillar.number}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#C5A15A]/80">
                    {pillar.tag}
                  </span>
                </div>

                {/* Card Body */}
                <div className="pt-6 sm:pt-8">
                  <h3 className="font-serif text-3xl font-normal leading-snug text-[#FFFDF7] sm:text-[2.15rem]">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-[1.85] text-[#F8F5EC]/78 sm:text-base">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
