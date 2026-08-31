import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import reviews from '../data/reviews.js'
import Magnetic from './Magnetic.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function Reviews() {
  const root = useRef(null)
  const cardRef = useRef(null)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.reviews-reveal', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const change = (dir) => {
    const next = (index + dir + reviews.length) % reviews.length
    gsap.timeline()
      .to(cardRef.current, { opacity: 0, x: dir * -24, duration: 0.25, ease: 'power2.in' })
      .call(() => setIndex(next))
      .fromTo(cardRef.current, { opacity: 0, x: dir * 24 }, { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' })
  }

  const r = reviews[index]

  return (
    <section id="reviews" ref={root} className="relative overflow-hidden bg-paper px-6 py-28 grid-sheet md:px-10 md:py-36">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(255,77,28,0.12) 0%, transparent 70%)' }}
      />
      <div className="relative mx-auto max-w-4xl">
        <div className="reviews-reveal mb-16 flex items-end justify-between border-b hairline pb-4">
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest2 text-ink/60">
            Sheet A-200 — Client Notes
          </h2>
          <span className="hidden font-mono text-[11px] uppercase tracking-widest2 text-concrete md:block">
            {index + 1} / {reviews.length}
          </span>
        </div>

        <div ref={cardRef} className="reviews-reveal relative min-h-[220px] border-l-2 border-signal pl-8">
          <span className="pointer-events-none absolute -left-3 -top-6 select-none font-serif text-8xl text-ink/10">
            &ldquo;
          </span>
          <div className="mb-6 flex gap-1 text-signal">
            {Array.from({ length: r.rating }).map((_, i) => (
              <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <p className="font-serif text-2xl leading-snug text-ink md:text-3xl">{r.quote}</p>
          <div className="mt-8 flex items-baseline gap-3 border-t hairline pt-4 font-mono text-[11px] uppercase tracking-widest2">
            <span className="text-ink">{r.name}</span>
            <span className="text-concrete">— {r.role}</span>
          </div>
        </div>

        <div className="reviews-reveal mt-12 flex items-center gap-3">
          <Magnetic>
            <button
              onClick={() => change(-1)}
              data-cursor-big="true"
              className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border hairline text-ink transition-colors hover:bg-ink hover:text-paper"
              aria-label="Previous review"
            >
              <ArrowLeft size={16} />
            </button>
          </Magnetic>
          <Magnetic>
            <button
              onClick={() => change(1)}
              data-cursor-big="true"
              className="focus-ring flex h-11 w-11 items-center justify-center rounded-full border hairline text-ink transition-colors hover:bg-ink hover:text-paper"
              aria-label="Next review"
            >
              <ArrowRight size={16} />
            </button>
          </Magnetic>
          <div className="ml-2 flex gap-1.5">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to review ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-6 bg-signal' : 'w-1.5 bg-ink/20 hover:bg-ink/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
