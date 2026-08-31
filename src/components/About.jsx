import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const NOTES = [
  {
    tag: 'N.01',
    title: 'Site before style',
    body: 'Every project starts with two weeks on site before a line is drawn — sun path, water flow, the way people already move through the plot.',
  },
  {
    tag: 'N.02',
    title: 'One material, said clearly',
    body: 'Each building leans on a single dominant material, used honestly, rather than a catalogue of finishes competing for attention.',
  },
  {
    tag: 'N.03',
    title: 'Built by hand, where possible',
    body: 'We work with local masons and carpenters over prefabricated systems whenever the budget and timeline allow it.',
  },
]

const STATS = [
  { value: '25', label: 'Years in Practice' },
  { value: '500', label: 'Projects Built' },
]

export default function About() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })

      gsap.utils.toArray('.stat-num').forEach((el) => {
        const end = parseFloat(el.dataset.value)
        const obj = { val: 0 }
        gsap.to(obj, {
          val: end,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => (el.textContent = Math.round(obj.val)),
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={root} className="relative overflow-hidden bg-paper px-6 py-28 grid-sheet md:px-10 md:py-36">
      <span className="pointer-events-none absolute -top-10 right-0 select-none font-display text-[16rem] font-semibold leading-none text-ink/[0.03] md:text-[22rem]">
        01
      </span>

      <div className="relative mx-auto max-w-6xl">
        <div className="about-reveal mb-16 flex items-end justify-between border-b hairline pb-4">
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest2 text-ink/60">
            Sheet A-001 — Practice Info
          </h2>
          <span className="hidden font-mono text-[11px] uppercase tracking-widest2 text-concrete md:block">
            Rev. 03 / 2026
          </span>
        </div>

        <div className="grid grid-cols-1 gap-14 md:grid-cols-12">
          <div className="about-reveal md:col-span-5">
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden border hairline bg-charcoal p-2">
                <div className="h-full w-full overflow-hidden">
                  <img
                    src="/architect.jpeg"
                    alt="Kabir Anand reviewing drawings at his studio desk"
                    className="h-full w-full object-cover object-top   transition-transform duration-700 ease-out hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
              <span className="pointer-events-none absolute -left-2 -top-2 h-4 w-4 border-l border-t border-signal" />
              <span className="pointer-events-none absolute -right-2 -top-2 h-4 w-4 border-r border-t border-signal" />
              <span className="pointer-events-none absolute -bottom-2 -left-2 h-4 w-4 border-b border-l border-signal" />
              <span className="pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 border-b border-r border-signal" />
              <span className="pointer-events-none absolute -bottom-6 left-0 font-mono text-[10px] uppercase tracking-widest2 text-concrete">
                Fig. 02 — Inderjeet singh
              </span>
            </div>
          </div>

          <div className="md:col-span-7">
            <p className="about-reveal font-serif text-3xl leading-snug text-ink md:text-4xl">
              <span className="text-signal">&ldquo;</span>Good architecture is mostly the discipline to leave things
              out. What stays should earn its place.<span className="text-signal">&rdquo;</span>
            </p>

            <p className="about-reveal mt-6 max-w-xl font-body text-ink/70 leading-relaxed">
              Inderjeet Singh brings over 25 years of experience in architecture and design, having started his practice in 1998. Based in New Delhi, he has successfully delivered more than 500 projects across residential, civic, and industrial spaces. With a hands-on approach, he remains closely involved in every project, from the initial site visit through to the final details, ensuring thoughtful design and meticulous execution at every stage.
            </p>

            <div className="mt-12 space-y-8 border-t hairline pt-8">
              {NOTES.map((n) => (
                <div
                  key={n.tag}
                  className="about-reveal group grid grid-cols-[3.5rem_1fr] gap-4 border-l border-transparent pl-4 -ml-4 transition-colors duration-300 hover:border-signal sm:grid-cols-[4.5rem_1fr]"
                >
                  <span className="font-mono text-xs text-signal">{n.tag}</span>
                  <div>
                    <h3 className="font-display text-base font-semibold uppercase tracking-wide text-ink transition-transform duration-300 group-hover:translate-x-1">
                      {n.title}
                    </h3>
                    <p className="mt-1.5 font-body text-sm leading-relaxed text-ink/65">{n.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="about-reveal mt-24 grid grid-cols-2 gap-px overflow-hidden border hairline bg-ink/10 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="group bg-paper p-6 transition-colors duration-300 hover:bg-ink">
              <div className="flex items-baseline font-display text-4xl font-semibold text-ink transition-colors duration-300 group-hover:text-paper md:text-5xl">
                <span className="stat-num" data-value={s.value}>0</span>
                <span className="text-signal">+</span>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-widest2 text-concrete transition-colors duration-300 group-hover:text-concreteLight">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
