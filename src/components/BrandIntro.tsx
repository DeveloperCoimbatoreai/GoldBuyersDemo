import { motion } from 'framer-motion'
import { ArrowUpRight, Banknote, Scale, ShieldCheck, Sparkles } from 'lucide-react'

const SERVICE_HIGHLIGHTS = [
  {
    icon: Sparkles,
    title: 'Certified Testing',
    description: 'State-of-the-art XRF machines for accurate purity testing.',
  },
  {
    icon: Scale,
    title: 'Accurate Weighing',
    description: 'Government-certified digital scales for precise measurements.',
  },
  {
    icon: Banknote,
    title: 'Instant Payment',
    description: 'Cash or bank transfer immediately after evaluation.',
  },
  {
    icon: ShieldCheck,
    title: 'No Hidden Charges',
    description: 'Transparent pricing with no deductions or commissions.',
  },
]

const EVALUATION_SHOWCASE = [
  {
    image: '/images/service-testing.jpg',
    alt: 'Illustrative XRF gold purity testing machine analyzing gold ornaments',
    tag: 'Certified XRF Testing',
    meta: 'Accurate Purity Analysis',
    caption: 'Non-destructive XRF spectrometer testing performed transparently right in front of you.',
  },
  {
    image: '/images/service-weighing.jpg',
    alt: 'Illustrative gold ornaments placed on a precision digital weighing scale',
    tag: 'Precision Digital Weighing',
    meta: 'Complete Transparency',
    caption: 'Every gram measured on government-certified digital scales with zero hidden deductions.',
  },
]

export function BrandIntro() {
  return (
    <section
      id="services"
      className="relative bg-[#F8F5EC] py-20 md:py-28 text-[#211A12]"
      aria-labelledby="our-services-heading"
    >
      <div className="rj-container">
        {/* Balanced Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#C5A15A]/25 pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#9C762E]">
              <span className="h-px w-8 bg-[#C5A15A]" />
              Our Services
            </p>

            <h2
              id="our-services-heading"
              className="font-serif text-4xl font-normal leading-[1.12] text-[#211A12] sm:text-5xl lg:text-[3.3rem]"
            >
              Gold &amp; Silver{' '}
              <span className="italic text-[#9C762E]">Buying Services</span>
            </h2>
          </div>

          <div className="max-w-md lg:text-right">
            <p className="text-sm leading-relaxed text-[#211A12]/75 sm:text-base">
              We offer comprehensive gold and silver buying services with the
              best market rates and complete transparency.
            </p>
            <a
              href="#contact"
              className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9C762E] transition-colors hover:text-[#211A12]"
            >
              Book a Free Evaluation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        {/* 4 Elevated / Shadow Service Highlight Cards — Full-Width Balanced Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col justify-between rounded-sm border border-[#C5A15A]/20 bg-[#FFFDF7] p-7 shadow-[0_12px_32px_-12px_rgba(33,26,18,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15A]/55 hover:shadow-[0_22px_44px_-14px_rgba(33,26,18,0.2)]"
              >
                <div>
                  <div className="mb-5 flex h-11 w-11 items-center justify-center border border-[#C5A15A]/35 bg-[#F8F5EC] text-[#9C762E] transition-colors duration-300 group-hover:bg-[#C5A15A] group-hover:text-[#171512]">
                    <Icon className="h-5 w-5 stroke-[1.5]" />
                  </div>
                  <h3 className="font-serif text-2xl font-normal text-[#211A12]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#211A12]/72">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Side-by-Side Elevated Visual Showcase Cards (Zero Empty Space) */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {EVALUATION_SHOWCASE.map((card, idx) => (
            <motion.div
              key={card.tag}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group overflow-hidden rounded-sm border border-[#C5A15A]/20 bg-[#FFFDF7] p-3.5 shadow-[0_14px_36px_-12px_rgba(33,26,18,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15A]/50 hover:shadow-[0_24px_48px_-14px_rgba(33,26,18,0.22)] sm:p-4"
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
