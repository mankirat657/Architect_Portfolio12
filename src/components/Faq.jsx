import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Plus } from 'lucide-react'
import faq from '../data/faq.js'

gsap.registerPlugin(ScrollTrigger)

export default function Faq({ dark = false }) {
  const root = useRef(null)
  const [open, setOpen] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.faq-reveal', {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.06,
        scrollTrigger: { trigger: root.current, start: 'top 82%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const border = dark ? 'hairline-dark' : 'hairline'
  const sub = dark ? 'text-paper/60' : 'text-ink/60'
  const bg = dark ? 'bg-ink text-paper grid-sheet-dark' : 'bg-paper text-ink grid-sheet'

  return (
    <section ref={root} className={`relative overflow-hidden px-6 py-28 md:px-10 md:py-36 ${bg}`}>
      <div className="relative mx-auto max-w-4xl">
        <div className={`faq-reveal mb-16 flex items-end justify-between border-b ${border} pb-4`}>
          <h2 className={`font-display text-sm font-semibold uppercase tracking-widest2 ${sub}`}>
            Sheet A-170 — Frequently Asked
          </h2>
        </div>

        <div className={`divide-y ${border} border-y ${border}`}>
          {faq.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className="faq-reveal">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  data-cursor-big="true"
                  className="focus-ring flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-semibold uppercase tracking-wide md:text-lg">
                    {f.q}
                  </span>
                  <Plus
                    size={18}
                    className={`shrink-0 text-signal transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                  />
                </button>
                <div
                  className="grid overflow-hidden transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="min-h-0">
                    <p className={`max-w-2xl pb-6 font-body text-sm leading-relaxed ${dark ? 'text-paper/70' : 'text-ink/70'}`}>
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
