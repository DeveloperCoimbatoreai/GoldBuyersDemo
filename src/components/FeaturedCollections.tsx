import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useSectionScrollReveal } from '../hooks/useSectionScrollReveal'

interface CollectionItem {
  title: string
  edition: string
  subtitle: string
  image: string
  alt: string
}

const COLLECTIONS: CollectionItem[] = [
  {
    title: 'Bridal Necklaces',
    edition: 'Gold & Covering',
    subtitle: 'Statement chokers, layered bridal drapes, and ornate ruby-accented necklaces.',
    image: '/images/cat-necklaces.jpg',
    alt: 'Rani Gold Covering handcrafted bridal gold and covering necklaces',
  },
  {
    title: 'Gold & Covering Chains',
    edition: 'Gold & Covering',
    subtitle: 'Refined daily-wear chains, mugappu styles, and classic braided links.',
    image: '/images/cat-chains.jpg',
    alt: 'Rani Gold Covering finely linked gold and covering chains',
  },
  {
    title: 'Carved Bangles & Kadas',
    edition: 'Gold & Covering',
    subtitle: 'Intricately carved floral bangles, bridal stacks, and antique-finish kadas.',
    image: '/images/cat-bangles.jpg',
    alt: 'Rani Gold Covering carved gold and covering bangles',
  },
  {
    title: 'Jhumkas & Earrings',
    edition: 'Gold & Covering',
    subtitle: 'Traditional South Indian jhumkas, pearl-drop chandbalis, and timeless studs.',
    image: '/images/cat-earrings.jpg',
    alt: 'Rani Gold Covering ornate gold and covering jhumka earrings',
  },
  {
    title: 'Sculpted Rings',
    edition: 'Gold & Covering',
    subtitle: 'Minimal everyday bands and statement sculpted rings for every occasion.',
    image: '/images/cat-rings.jpg',
    alt: 'Rani Gold Covering sculpted gold and covering rings',
  },
  {
    title: 'Temple & Covering Sets',
    edition: 'Signature Bridal',
    subtitle: 'Heirloom Lakshmi harams, kasu malas, and complete bridal covering ensembles.',
    image: '/images/cat-traditional.jpg',
    alt: 'Rani Gold Covering South Indian temple gold and premium covering bridal sets',
  },
]

export function FeaturedCollections() {
  const sectionRef = useRef<HTMLElement>(null)
  useSectionScrollReveal(sectionRef)

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="bg-[#FFFDF7] py-20 md:py-28 text-[#211A12]"
      aria-labelledby="collections-heading"
    >
      <div className="rj-container">
        {/* Section Header */}
        <div
          data-reveal-header
          className="flex flex-col justify-between gap-6 border-b border-[#C5A15A]/25 pb-10 md:flex-row md:items-end will-change-transform"
        >
          <div className="max-w-xl">
            <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#9C762E]">
              <span className="h-px w-8 bg-[#C5A15A]" />
              Signature Collections
            </p>
            <h2
              id="collections-heading"
              className="font-serif text-4xl font-normal leading-tight text-[#211A12] sm:text-5xl"
            >
              Gold &amp; Covering{' '}
              <span className="italic text-[#9C762E]">Masterpieces</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#211A12]/70">
            Explore six curated jewellery categories crafted in fine gold and
            premium gold covering finishes for weddings, festivals, and daily
            wear.
          </p>
        </div>

        {/* 6 Elevated / Shadow Collection Cards */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {COLLECTIONS.map((item) => (
            <article
              key={item.title}
              data-reveal-card
              className="group flex flex-col overflow-hidden rounded-sm border border-[#C5A15A]/20 bg-[#FFFDF7] shadow-[0_14px_36px_-12px_rgba(33,26,18,0.13)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15A]/55 hover:shadow-[0_24px_48px_-14px_rgba(33,26,18,0.22)] will-change-transform"
            >
              <a
                href={`https://wa.me/918300123982?text=${encodeURIComponent(
                  `Hello Rani Gold Covering, I would like to explore your ${item.title} (Gold & Covering) collection.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 flex-col focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A15A]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#211A12]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171512]/55 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40" />
                  <span className="absolute top-4 left-4 bg-[#171512]/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#D4AF37] backdrop-blur-xs">
                    {item.edition}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-[#211A12] transition-colors group-hover:text-[#9C762E]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#211A12]/70">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#C5A15A]/20 pt-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9C762E]">
                      Enquire on WhatsApp
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#9C762E] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
