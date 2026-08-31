import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import process from '../data/process.js'

gsap.registerPlugin(ScrollTrigger)

export default function ProcessTimeline() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.proc-reveal', {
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
        <div className="proc-reveal mb-16 flex items-end justify-between border-b hairline pb-4">
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest2 text-ink/60">
            Sheet A-160 — How a Project Runs
          </h2>
          <span className="hidden font-mono text-[11px] uppercase tracking-widest2 text-concrete md:block">
            Typical Residential Timeline
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
          {process.map((p) => (
            <div key={p.step} className="proc-reveal group flex gap-5 border-b hairline pb-8">
              <span className="font-display text-4xl font-semibold text-ink/15 transition-colors duration-300 group-hover:text-signal/40 md:text-5xl">
                {p.step}
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest2 text-signal">{p.duration}</p>
                <h3 className="mt-1 font-display text-lg font-semibold uppercase tracking-wide text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 max-w-md font-body text-sm leading-relaxed text-ink/65">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
