import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function PageHero({ sheet, kicker, title, description, dark = false }) {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pagehero-reveal', {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.1,
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const border = dark ? 'hairline-dark' : 'hairline'
  const sub = dark ? 'text-paper/60' : 'text-ink/60'
  const grid = dark ? 'grid-sheet-dark' : 'grid-sheet'

  return (
    <section
      ref={root}
      className={`relative overflow-hidden px-6 pb-16 pt-32 md:px-10 md:pb-20 md:pt-40 ${grid} ${
        dark ? 'bg-ink text-paper' : 'bg-paper text-ink'
      }`}
    >
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-[26rem] w-[26rem] rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(255,77,28,0.18) 0%, transparent 70%)' }}
      />
      <div className="relative mx-auto max-w-6xl">
        <div className={`pagehero-reveal mb-8 flex items-end justify-between border-b ${border} pb-4`}>
          <h1 className={`font-display text-sm font-semibold uppercase tracking-widest2 ${sub}`}>
            Sheet {sheet} — {kicker}
          </h1>
        </div>
        <p className="pagehero-reveal max-w-3xl font-display text-4xl font-semibold uppercase leading-[1.05] md:text-6xl">
          {title}
        </p>
        {description && (
          <p className={`pagehero-reveal mt-6 max-w-2xl font-body text-base leading-relaxed md:text-lg ${dark ? 'text-paper/70' : 'text-ink/70'}`}>
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
