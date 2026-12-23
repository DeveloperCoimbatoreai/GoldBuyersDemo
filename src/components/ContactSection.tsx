import { useRef } from 'react'
import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { useSectionScrollReveal } from '../hooks/useSectionScrollReveal'

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useSectionScrollReveal(sectionRef)

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-[#171512] py-20 md:py-28 text-[#F8F5EC]"
      aria-labelledby="contact-heading"
    >
      <div className="rj-container">
        <div
          data-reveal-card
          className="rounded-sm border border-[#C5A15A]/30 bg-[#211A12]/80 px-6 py-14 shadow-[0_28px_64px_-20px_rgba(0,0,0,0.75)] sm:px-12 md:py-20 lg:px-20 will-change-transform"
        >
          <div className="mx-auto max-w-3xl text-center">
            <div data-reveal-header className="will-change-transform">
              <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A15A]">
                <span className="h-px w-8 bg-[#C5A15A]" />
                Visit or Connect
                <span className="h-px w-8 bg-[#C5A15A]" />
              </p>

              <h2
                id="contact-heading"
                className="font-serif text-4xl font-normal leading-tight text-[#FFFDF7] sm:text-5xl lg:text-6xl"
              >
                Find Your <span className="italic text-[#D4AF37]">Timeless Piece</span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#F8F5EC]/75 sm:text-base">
                Visit us in Coimbatore to explore our fine gold and premium
                covering jewellery collections, or connect directly on call or
                WhatsApp.
              </p>
            </div>

            {/* Verified Business Details */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-y border-[#C5A15A]/20 py-8 sm:grid-cols-2">
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C5A15A]">
                  Location
                </span>
                <p className="mt-2 font-serif text-2xl text-[#FFFDF7]">Rani Gold Covering</p>
                <p className="mt-1 text-sm text-[#F8F5EC]/75">
                  Coimbatore, Tamil Nadu
                </p>
              </div>

              <div className="flex flex-col items-center sm:border-l sm:border-[#C5A15A]/20">
                <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C5A15A]">
                  Direct Telephone
                </span>
                <a
                  href="tel:+918300123982"
                  className="mt-2 font-serif text-2xl text-[#FFFDF7] transition-colors hover:text-[#D4AF37]"
                >
                  +91 83001 23982
                </a>
                <p className="mt-1 text-sm text-[#F8F5EC]/75">
                  Call or WhatsApp for collections &amp; orders
                </p>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
              <a
                href="tel:+918300123982"
                className="inline-flex items-center justify-center gap-2.5 bg-[#C5A15A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#171512] transition-colors duration-300 hover:bg-[#D4AF37]"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>

              <a
                href="https://wa.me/918300123982?text=Hello%20Rani%20Gold%20Covering%2C%20I%20would%20like%20to%20explore%20your%20gold%20and%20covering%20jewellery%20collections."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 border border-[#C5A15A] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#FFFDF7] transition-colors duration-300 hover:bg-[#C5A15A]/15 hover:text-[#D4AF37]"
              >
                <MessageCircle className="h-4 w-4 text-[#C5A15A]" />
                WhatsApp Us
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Rani+Gold+Covering+Coimbatore+Tamil+Nadu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 border border-[#F8F5EC]/25 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F8F5EC]/90 transition-colors duration-300 hover:border-[#C5A15A] hover:text-[#D4AF37]"
              >
                <MapPin className="h-4 w-4 text-[#C5A15A]" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
