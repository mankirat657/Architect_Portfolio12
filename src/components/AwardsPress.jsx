import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Award, Newspaper } from 'lucide-react'
import { awards, press } from '../data/awards.js'

gsap.registerPlugin(ScrollTrigger)

export default function AwardsPress({ dark = false }) {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ap-reveal', {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.06,
        scrollTrigger: { trigger: root.current, start: 'top 80%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const border = dark ? 'hairline-dark' : 'hairline'
  const sub = dark ? 'text-paper/60' : 'text-ink/60'
  const bg = dark ? 'bg-ink text-paper grid-sheet-dark' : 'bg-paper text-ink grid-sheet'

  return (
    <section ref={root} className={`relative overflow-hidden px-6 py-28 md:px-10 md:py-36 ${bg}`}>
      <div className="relative mx-auto max-w-6xl">
        <div className={`ap-reveal mb-16 flex items-end justify-between border-b ${border} pb-4`}>
          <h2 className={`font-display text-sm font-semibold uppercase tracking-widest2 ${sub}`}>
            Sheet A-250 — Awards &amp; Press
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-14 md:grid-cols-2">
          <div>
            <p className="ap-reveal mb-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest2 text-signal">
              <Award size={14} /> Recognition
            </p>
            <ul className={`divide-y ${border} border-y ${border}`}>
              {awards.map((a) => (
                <li key={a.title} className="ap-reveal flex items-baseline justify-between gap-4 py-4">
                  <div>
                    <p className="font-display text-sm font-semibold uppercase tracking-wide">{a.title}</p>
                    <p className={`mt-1 font-body text-sm ${dark ? 'text-paper/60' : 'text-ink/60'}`}>{a.note}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-signal">{a.year}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="ap-reveal mb-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest2 text-signal">
              <Newspaper size={14} /> As Featured In
            </p>
            <ul className={`divide-y ${border} border-y ${border}`}>
              {press.map((p) => (
                <li key={p.title} className="ap-reveal py-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest2 text-concrete">{p.outlet}</p>
                  <p className="mt-1 font-display text-sm font-semibold uppercase tracking-wide">{p.title}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
