import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AboutSection from '../components/About.jsx'
import AwardsPress from '../components/AwardsPress.jsx'
import CTABanner from '../components/CTABanner.jsx'
import useSeo from '../lib/useSeo.js'

gsap.registerPlugin(ScrollTrigger)

const MILESTONES = [
  { year: '2014', title: 'Studio Founded', body: 'Kabir Anand leaves Studio Mumbai after five years to start Anand Atelier in New Delhi, working solo out of a rented room in Hauz Khas.' },
  { year: '2017', title: 'First Civic Commission', body: 'A village trust in Haryana commissions the studio\u2019s first public building, setting the template for low-budget, high-daylight civic work.' },
  { year: '2019', title: 'Studio Moves to Hauz Khas Village', body: 'The practice grows to a five-person team and moves into its current studio space, a converted first-floor apartment overlooking the deer park.' },
  { year: '2021', title: 'First National Award', body: 'The Karol Bagh Infill Studio wins recognition for making a 12-foot-wide plot into a full, cross-ventilated home.' },
  { year: '2023', title: '40+ Projects Milestone', body: 'The studio crosses 40 built projects across six Indian states, spanning residential, workplace, civic and industrial work.' },
  { year: '2026', title: 'Taking on New Work', body: 'The studio continues to take on a small number of new commissions each year, kept deliberately unscaled and led directly by Kabir Anand.' },
]

function Journey() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.journey-reveal', {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 78%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative overflow-hidden bg-ink px-6 py-28 text-paper grid-sheet-dark md:px-10 md:py-36">
      <div className="relative mx-auto max-w-4xl">
        <div className="journey-reveal mb-16 flex items-end justify-between border-b hairline-dark pb-4">
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest2 text-paper/60">
            Sheet A-002 — Studio Timeline
          </h2>
        </div>

        <div className="space-y-0 border-l hairline-dark pl-8">
          {MILESTONES.map((m) => (
            <div key={m.year} className="journey-reveal relative pb-12 last:pb-0">
              <span className="absolute -left-[2.35rem] top-1 h-3 w-3 rounded-full border-2 border-signal bg-ink" />
              <span className="font-mono text-xs text-signal">{m.year}</span>
              <h3 className="mt-1 font-display text-lg font-semibold uppercase tracking-wide">{m.title}</h3>
              <p className="mt-2 max-w-lg font-body text-sm leading-relaxed text-paper/65">{m.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function About() {
  useSeo({
    title: 'About the Practice',
    description:
      'Anand Atelier is led by architect Kabir Anand from a small studio in New Delhi, working directly on every project since 2014.',
    path: '/about',
  })

  return (
    <>
      <div className="pt-16 md:pt-16">
        <AboutSection />
      </div>
      <Journey />
      <AwardsPress dark={false} />
      <CTABanner />
    </>
  )
}
