import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageHero from '../components/PageHero.jsx'
import ProcessTimeline from '../components/ProcessTimeline.jsx'
import Faq from '../components/Faq.jsx'
import CTABanner from '../components/CTABanner.jsx'
import services from '../data/services.js'
import useSeo from '../lib/useSeo.js'

gsap.registerPlugin(ScrollTrigger)

function ServicesGrid() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svcfull-reveal', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 80%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative bg-ink px-6 py-28 text-paper grid-sheet-dark md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="svcfull-reveal mb-16 flex items-end justify-between border-b hairline-dark pb-4">
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest2 text-paper/60">
            Sheet A-151 — Scope of Services
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
          {services.map((s) => (
            <div key={s.id} className="svcfull-reveal border-t hairline-dark pt-6">
              <span className="font-mono text-xs text-signal">{s.tag}</span>
              <h3 className="mt-2 font-display text-2xl font-semibold uppercase leading-tight">{s.title}</h3>
              <p className="mt-3 max-w-md font-body text-sm leading-relaxed text-paper/70">{s.summary}</p>
              <ul className="mt-5 space-y-2.5">
                {s.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 font-body text-sm text-paper/75">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Services() {
  useSeo({
    title: 'Services',
    description:
      'Residential, workplace, civic, heritage and interior architecture services from Anand Atelier — plus how a typical project runs, from first site visit to handover.',
    path: '/services',
  })

  return (
    <>
      <PageHero
        sheet="A-150"
        kicker="Services & Process"
        title="What the Studio Does"
        description="Full architectural design and site supervision, plus a smaller set of shorter consulting engagements — six services, one process, from first site visit to final snag list."
        dark={false}
      />
      <ServicesGrid />
      <ProcessTimeline />
      <Faq dark />
      <CTABanner />
    </>
  )
}
