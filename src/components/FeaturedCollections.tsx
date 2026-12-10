import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'

interface BuyingService {
  code: string
  title: string
  description: string
  highlights: string[]
  image: string
  alt: string
}

const BUYING_SERVICES: BuyingService[] = [
  {
    code: '01',
    title: 'Second Hand Gold Buyers',
    description:
      'We buy all types of used gold jewelry including chains, bangles, rings, earrings, and necklaces. Our experts evaluate each piece carefully using advanced testing equipment to ensure you get the best market price.',
    highlights: [
      'All types of gold jewelry accepted.',
      '22K, 18K, 14K gold evaluation.',
      'Instant purity testing.',
      'Same-day cash payment.',
    ],
    image: '/images/brand-intro.jpg',
    alt: 'Traditional gold chains, bangles, rings, and necklaces for second hand gold buying evaluation',
  },
  {
    code: '02',
    title: 'Second Hand Silver Buyers',
    description:
      'Sell your silver jewelry, utensils, and artifacts at competitive market rates. We purchase all silver items regardless of their condition or design.',
    highlights: [
      'Silver jewelry & utensils.',
      'Antique silver items.',
      'Silver coins accepted.',
      'Fair market pricing.',
    ],
    image: '/images/buy-silver.jpg',
    alt: 'Silver utensils, silver jewellery, antique silver items, and silver coins',
  },
  {
    code: '03',
    title: 'Old Gold & Silver Buyers',
    description:
      'Convert your old, broken, or unused gold and silver items into instant cash. We accept items in any condition — damaged, broken, or outdated designs are welcome.',
    highlights: [
      'Broken jewelry accepted.',
      'Outdated designs welcome.',
      'No minimum quantity.',
      'Best value guaranteed.',
    ],
    image: '/images/buy-old-gold.jpg',
    alt: 'Old gold ornaments, broken jewellery, and unused precious metals ready for evaluation',
  },
  {
    code: '04',
    title: 'Pledged Gold & Silver Buyers',
    description:
      'Have gold or silver pledged at banks or finance companies? We help you release your pledged items by offering better rates and immediate cash settlement.',
    highlights: [
      'Release from banks/NBFCs.',
      'Better than pledge rates.',
      'Complete documentation.',
      'Hassle-free process.',
    ],
    image: '/images/buy-pledged.jpg',
    alt: 'Gold ornaments alongside formal financial evaluation documentation for pledged gold release',
  },
  {
    code: '05',
    title: 'Gold Coins & Bars Buyers',
    description:
      'Sell your gold coins and bars at premium rates. We accept gold bars and coins of all weights and certifications with proper documentation.',
    highlights: [
      'All weights accepted.',
      'Certified & branded bars.',
      'Investment gold coins.',
      'Premium pricing.',
    ],
    image: '/images/buy-coins-bars.jpg',
    alt: 'Premium gold bullion bars and investment gold coins for precious metal buying',
  },
]

export function FeaturedCollections() {
  return (
    <section
      id="what-we-buy"
      className="bg-[#FFFDF7] py-20 md:py-28 lg:py-32 text-[#211A12]"
      aria-labelledby="what-we-buy-heading"
    >
      <div className="rj-container">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#C5A15A]/25 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#9C762E]">
              <span className="h-px w-8 bg-[#C5A15A]" />
              What We Buy
            </p>
            <h2
              id="what-we-buy-heading"
              className="font-serif text-4xl font-normal leading-tight text-[#211A12] sm:text-5xl"
            >
              Our Comprehensive{' '}
              <span className="italic text-[#9C762E]">Services</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#211A12]/70">
            We purchase all types of gold and silver items at the best market
            rates.
          </p>
        </div>

        {/* Five Premium Buying Service Cards */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-6">
          {BUYING_SERVICES.map((service, idx) => {
            // First 3 cards span 2 columns each (3-up on lg); last 2 cards span 3 columns each (2-up balanced row on lg)
            const lgSpan = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: (idx % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group flex flex-col overflow-hidden rounded-sm border border-[#C5A15A]/20 bg-[#FFFDF7] shadow-[0_14px_36px_-12px_rgba(33,26,18,0.13)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15A]/55 hover:shadow-[0_24px_48px_-14px_rgba(33,26,18,0.22)] ${lgSpan}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#211A12]">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171512]/50 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40" />
                  <span className="absolute top-4 left-4 bg-[#171512]/80 px-3 py-1 text-[10px] font-medium tracking-[0.24em] text-[#D4AF37] backdrop-blur-xs">
                    {service.code}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-[#211A12] sm:text-[1.7rem]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#211A12]/75">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#C5A15A]/20 pt-5">
                      {service.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#211A12]/85 sm:text-[13px]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9C762E]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#C5A15A]/20">
                    <a
                      href={`https://wa.me/919894873473?text=${encodeURIComponent(
                        `Hello RJ GOLD, I would like an evaluation for ${service.title}.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9C762E] transition-colors hover:text-[#211A12]"
                    >
                      Get Free Valuation
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
