import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import services from '../data/services.js'

gsap.registerPlugin(ScrollTrigger)

export default function ServicesTeaser() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-reveal', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 78%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative overflow-hidden bg-paper px-6 py-28 grid-sheet md:px-10 md:py-36">
      <div className="relative mx-auto max-w-6xl">
        <div className="svc-reveal mb-16 flex flex-wrap items-end justify-between gap-4 border-b hairline pb-4">
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest2 text-ink/60">
            Sheet A-150 — What the Studio Does
          </h2>
          <Link
            to="/services"
            data-cursor-big="true"
            className="focus-ring group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest2 text-signal"
          >
            All Services &amp; Process
            <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden border hairline bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.id}
              to="/services"
              data-cursor-big="true"
              className="svc-reveal group relative flex flex-col justify-between gap-6 bg-paper p-7 transition-colors duration-300 hover:bg-ink"
            >
              <div>
                <span className="font-mono text-xs text-signal">{s.tag}</span>
                <h3 className="mt-3 font-display text-lg font-semibold uppercase leading-tight text-ink transition-colors duration-300 group-hover:text-paper">
                  {s.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-ink/65 transition-colors duration-300 group-hover:text-paper/70">
                  {s.summary}
                </p>
              </div>
              <ArrowUpRight
                size={18}
                className="text-concrete transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-signal"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
