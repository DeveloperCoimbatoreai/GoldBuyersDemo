import { motion } from 'framer-motion'

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Visit Us',
    description: 'Come to our office with your gold or silver items.',
  },
  {
    number: '02',
    title: 'Evaluation',
    description: 'Our experts test purity and weigh your items.',
  },
  {
    number: '03',
    title: 'Best Price',
    description: 'Get a quote based on current market rates.',
  },
  {
    number: '04',
    title: 'Instant Cash',
    description: 'Receive immediate payment — cash or transfer.',
  },
]

export function CraftsmanshipSection() {
  return (
    <section
      id="how-it-works"
      className="bg-[#211A12] py-20 md:py-28 lg:py-32 text-[#F8F5EC]"
      aria-labelledby="how-it-works-heading"
    >
      <div className="rj-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Professional Evaluation Photography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="border border-[#C5A15A]/30 bg-[#171512] p-3">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src="/images/process-evaluation.jpg"
                  alt="Illustrative professional jewellery evaluation and weighing process"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.div>

          {/* Four-Step Process Timeline */}
          <div className="lg:col-span-7">
            <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A15A]">
              <span className="h-px w-8 bg-[#C5A15A]" />
              How It Works
            </p>

            <h2
              id="how-it-works-heading"
              className="font-serif text-4xl font-normal leading-tight text-[#FFFDF7] sm:text-5xl"
            >
              Simple &amp;{' '}
              <span className="italic text-[#D4AF37]">Transparent Process</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F8F5EC]/75 sm:text-base">
              Selling your gold and silver has never been easier.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {PROCESS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="border-t border-[#C5A15A]/30 pt-5"
                >
                  <span className="text-[11px] font-medium tracking-[0.26em] text-[#C5A15A]">
                    {step.number}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-normal text-[#FFFDF7]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F8F5EC]/70">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
