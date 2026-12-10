import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export function WhyChooseSection() {
  return (
    <section
      className="bg-[#F8F5EC] py-20 md:py-28 lg:py-32 text-[#211A12]"
      aria-labelledby="premium-service-heading"
    >
      <div className="rj-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#9C762E]">
              <span className="h-px w-8 bg-[#C5A15A]" />
              Premium Service
            </p>

            <h2
              id="premium-service-heading"
              className="font-serif text-4xl font-normal leading-tight text-[#211A12] sm:text-5xl"
            >
              Investment Grade{' '}
              <span className="italic text-[#9C762E]">Gold &amp; Silver</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-[1.85] text-[#211A12]/80 sm:text-base">
              Whether you have gold coins, silver bars, or investment-grade
              precious metals, we offer premium rates for all your assets. Our
              transparent evaluation process ensures you always get the best
              value.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#C5A15A]/30 pt-7 sm:max-w-md">
              <div>
                <p className="font-serif text-2xl text-[#211A12]">Gold Bullion</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#9C762E]">
                  Coins &amp; Certified Bars
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#211A12]">Silver Bars</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#9C762E]">
                  Premium Market Value
                </p>
              </div>
            </div>

            <div className="mt-9">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 bg-[#211A12] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFFDF7] transition-colors duration-300 hover:bg-[#9C762E]"
              >
                Request Bullion Evaluation
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Luxury Bullion Photography */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="border border-[#C5A15A]/35 bg-[#FFFDF7] p-3 sm:p-4">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#211A12]">
                <img
                  src="/images/premium-bullion.jpg"
                  alt="Luxury gold coins, gold bullion bars, and silver bars for investment-grade evaluation"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between px-1 text-[11px] uppercase tracking-[0.22em] text-[#9C762E]">
                <span>Gold Coins &amp; Bullion Bars</span>
                <span>RJ GOLD &middot; Coimbatore</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
