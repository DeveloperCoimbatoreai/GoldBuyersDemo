import { useRef } from 'react'
import { Crown, Gem, HeartHandshake, ShieldCheck } from 'lucide-react'
import { useSectionScrollReveal } from '../hooks/useSectionScrollReveal'

const PROMISE_CARDS = [
  {
    icon: Gem,
    title: 'Gold & Covering Under One Roof',
    description:
      'Choose effortlessly between fine gold heirlooms and high-finish gold covering collections for every event.',
  },
  {
    icon: Crown,
    title: 'Bridal & Festive Styling',
    description:
      'Coordinated necklaces, harams, bangles, and jhumkas curated to complete traditional South Indian ensembles.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-First Experience',
    description:
      'Attentive, unhurried boutique service so you can select every ornament with complete confidence.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted in Coimbatore',
    description:
      'Built on lasting relationships, transparent guidance, and enduring quality across Coimbatore and Tamil Nadu.',
  },
]

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useSectionScrollReveal(sectionRef)

  return (
    <section
      ref={sectionRef}
      className="bg-[#F8F5EC] py-20 md:py-28 text-[#211A12]"
      aria-labelledby="why-choose-heading"
    >
      <div className="rj-container">
        <div
          data-reveal-header
          className="mx-auto max-w-2xl text-center will-change-transform"
        >
          <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#9C762E]">
            <span className="h-px w-8 bg-[#C5A15A]" />
            The Rani Gold Covering Promise
            <span className="h-px w-8 bg-[#C5A15A]" />
          </p>
          <h2
            id="why-choose-heading"
            className="font-serif text-4xl font-normal leading-tight text-[#211A12] sm:text-5xl"
          >
            Why Families Choose{' '}
            <span className="italic text-[#9C762E]">Rani Gold Covering</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISE_CARDS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                data-reveal-card
                className="group flex flex-col rounded-sm border border-[#C5A15A]/20 bg-[#FFFDF7] p-8 shadow-[0_12px_32px_-12px_rgba(33,26,18,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15A]/55 hover:shadow-[0_22px_44px_-14px_rgba(33,26,18,0.2)] will-change-transform"
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center border border-[#C5A15A]/35 bg-[#F8F5EC] text-[#9C762E] transition-colors duration-300 group-hover:bg-[#C5A15A] group-hover:text-[#171512]">
                  <Icon className="h-5 w-5 stroke-[1.5]" />
                </div>
                <h3 className="font-serif text-2xl font-normal text-[#211A12]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#211A12]/72">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
