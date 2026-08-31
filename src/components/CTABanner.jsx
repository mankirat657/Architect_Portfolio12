import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Magnetic from './Magnetic.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function CTABanner() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-reveal', {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 82%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative overflow-hidden bg-ink px-6 py-24 text-paper grid-sheet-dark md:px-10">
      <div
        className="pointer-events-none absolute -left-24 top-0 h-[24rem] w-[24rem] rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(255,77,28,0.22) 0%, transparent 70%)' }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 border-y hairline-dark py-10 md:flex-row md:items-end">
        <p className="cta-reveal max-w-xl font-display text-3xl font-semibold uppercase leading-[1.05] md:text-5xl">
          Have a site. Let&rsquo;s <span className="text-signal">draw</span> something on it.
        </p>
        <Magnetic className="cta-reveal" big>
          <Link
            to="/contact"
            data-cursor-big="true"
            className="focus-ring group inline-flex items-center gap-2.5 rounded-full bg-signal px-7 py-3.5 font-mono text-[11px] uppercase tracking-widest2 text-ink transition-colors hover:bg-paper"
          >
            Start a Conversation
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Magnetic>
        
      </div>
      <div className="">
          <iframe
                title="Inder Jeet Singh location map"
                src="https://www.google.com/maps?q=28.6535631,77.2714394&z=18&output=embed"
                width="100%"
                height="220"
                style={{
                  border: 0,
                  filter: "grayscale(1) invert(0.92) contrast(0.85)",
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
        </div>
    </section>
  )
}
