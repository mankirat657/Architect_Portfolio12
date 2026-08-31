import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import Magnetic from './Magnetic.jsx'

gsap.registerPlugin(ScrollTrigger)

const PLAN_LABELS = [
  { label: 'Residential Wing', top: '28.6%', left: '31.25%' },
  { label: 'Civic & Public', top: '28.6%', left: '68.75%' },
  { label: 'Workplace', top: '69.6%', left: '20.8%' },
]

const DIMENSIONS = [
  { value: '25', label: 'Yrs Practice' },
  { value: '500', label: 'Projects Built' },
]

export default function Hero() {
  const root = useRef(null)
  const pathRef = useRef(null)
  const gridRef = useRef(null)
  const svgWrapRef = useRef(null)
  const titleRef = useRef(null)
  const compassRef = useRef(null)
  const annotation = useRef(null)
  const ghostRef = useRef(null)
  const planRef = useRef(null)
  const labelsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = root.current.querySelectorAll('.reveal-line')
      const path = pathRef.current

      // hidden state set at runtime, never baked into the JSX,
      // so a failed/slow timeline can't leave the headline blank
      gsap.set(words, { yPercent: 100, opacity: 0 })

      let len = 0
      if (path) {
        len = path.getTotalLength()
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
      }

      const tl = gsap.timeline({ delay: 0.15, defaults: { ease: 'power4.out' } })
      tl.from(ghostRef.current, { opacity: 0, scale: 0.92, duration: 1.4, ease: 'power3.out' })
        .from('.hero-badge', { opacity: 0, y: -10, duration: 0.6 }, '-=1.1')
        .to(words, { yPercent: 0, opacity: 1, stagger: 0.09, duration: 1.1 }, '-=0.9')

      if (path) {
        tl.to(path, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' }, '-=0.8')
      }

      tl.from('.hero-meta', { opacity: 0, y: 12, stagger: 0.08, duration: 0.6 }, '-=0.6')
        .from('.hero-dim', { opacity: 0, scaleX: 0, duration: 0.7, ease: 'power2.out' }, '-=0.4')
        .from('.hero-cta', { opacity: 0, y: 14, stagger: 0.08, duration: 0.6 }, '-=0.5')
        .from('.hero-cue', { opacity: 0, duration: 0.6 }, '-=0.3')
        .from(compassRef.current, { opacity: 0, scale: 0.7, duration: 0.7, ease: 'back.out(1.7)' }, '-=1.1')
        .from(planRef.current, { opacity: 0, y: 24, scale: 0.97, duration: 0.9 }, '-=0.9')
        .from(annotation.current, { opacity: 0, x: -14, duration: 0.6 }, '-=0.5')
        .fromTo(
          annotation.current.querySelector('.leader-line'),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.5, ease: 'power2.out', transformOrigin: 'left center' },
          '<'
        )
        .from(labelsRef.current, { opacity: 0, y: 8, stagger: 0.12, duration: 0.5 }, '-=0.5')

      gsap.to(compassRef.current.querySelector('.compass-ring'), {
        rotate: 360,
        duration: 40,
        repeat: -1,
        ease: 'none',
      })

      gsap.to('.scroll-arrow', {
        y: 6,
        duration: 0.9,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      })

      gsap.to('.pulse-dot', {
        scale: 1.8,
        opacity: 0,
        duration: 1.4,
        repeat: -1,
        ease: 'power1.out',
      })

      gsap.to(svgWrapRef.current, {
        yPercent: -18,
        opacity: 0.4,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to(titleRef.current, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to(ghostRef.current, {
        yPercent: -26,
        xPercent: 4,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })

      const isTouch = window.matchMedia('(pointer: coarse)').matches
      if (!isTouch) {
        const el = root.current
        const gridX = gsap.quickTo(gridRef.current, 'x', { duration: 0.9, ease: 'power3.out' })
        const gridY = gsap.quickTo(gridRef.current, 'y', { duration: 0.9, ease: 'power3.out' })
        const svgX = gsap.quickTo(svgWrapRef.current, 'x', { duration: 0.7, ease: 'power3.out' })
        const svgY = gsap.quickTo(svgWrapRef.current, 'y', { duration: 0.7, ease: 'power3.out' })
        const ghostX = gsap.quickTo(ghostRef.current, 'x', { duration: 1.1, ease: 'power3.out' })
        const ghostY = gsap.quickTo(ghostRef.current, 'y', { duration: 1.1, ease: 'power3.out' })
        const planX = gsap.quickTo(planRef.current, 'x', { duration: 0.8, ease: 'power3.out' })
        const planY = gsap.quickTo(planRef.current, 'y', { duration: 0.8, ease: 'power3.out' })

        const onMove = (e) => {
          const rect = el.getBoundingClientRect()
          const x = e.clientX - rect.left
          const y = e.clientY - rect.top
          const nx = x / rect.width - 0.5
          const ny = y / rect.height - 0.5

          gridX(nx * -18)
          gridY(ny * -18)
          svgX(nx * 14)
          svgY(ny * 8)
          ghostX(nx * 22)
          ghostY(ny * 14)
          planX(nx * 8)
          planY(ny * 6)
        }

        el.addEventListener('mousemove', onMove)

        return () => {
          el.removeEventListener('mousemove', onMove)
        }
      }
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={root}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-paper px-6 pb-10 pt-24 md:px-10"
    >
      {/* parallax drafting grid */}
      <div ref={gridRef} className="pointer-events-none absolute -inset-x-10 -inset-y-10 grid-sheet" />

      {/* soft ambient glow for depth */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(255,77,28,0.18) 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-[24rem] w-[24rem] rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(24,23,18,0.1) 0%, transparent 70%)' }}
      />

      {/* giant ghost watermark for depth */}
      <span
        ref={ghostRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[24vw] font-semibold uppercase leading-none text-ink/[0.035] md:text-[17vw]"
      >
        Studio
      </span>

      {/* rotated scale label along the left edge */}
      <div className="pointer-events-none absolute left-3 top-1/2 z-10 hidden -translate-y-1/2 -rotate-90 whitespace-nowrap font-mono text-[10px] uppercase tracking-widest2 text-ink/35 lg:block">
        Scale — NTS &nbsp;·&nbsp; Sheet A-000 &nbsp;·&nbsp; Rev. 03
      </div>

      {/* availability badge */}
      <div className="hero-badge relative z-10 mb-6 inline-flex w-fit items-center gap-2 self-start rounded-full border hairline px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest2 text-ink/70">
        <span className="relative flex h-2 w-2 items-center justify-center">
          <span className="pulse-dot absolute h-2 w-2 rounded-full bg-signal" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-signal" />
        </span>
        Taking on new projects — Q1 2027
      </div>

      {/* rotating compass */}
      <div
        ref={compassRef}
        className="pointer-events-none absolute right-6 top-24 z-10 hidden h-16 w-16 items-center justify-center md:flex lg:right-10"
      >
        <svg viewBox="0 0 100 100" className="compass-ring h-full w-full">
          <circle cx="50" cy="50" r="46" fill="none" stroke="#181712" strokeOpacity="0.25" strokeWidth="1" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180
            const r1 = 40
            const r2 = i % 3 === 0 ? 32 : 36
            return (
              <line
                key={i}
                x1={50 + r1 * Math.sin(angle)}
                y1={50 - r1 * Math.cos(angle)}
                x2={50 + r2 * Math.sin(angle)}
                y2={50 - r2 * Math.cos(angle)}
                stroke="#181712"
                strokeOpacity="0.3"
                strokeWidth="1"
              />
            )
          })}
        </svg>
        <span className="absolute font-mono text-[10px] font-semibold text-signal">N</span>
      </div>

      {/* elevation line drawing */}
      <svg
        ref={svgWrapRef}
        className="pointer-events-none absolute inset-x-0 bottom-24 h-auto w-full opacity-80 md:bottom-28"
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
        style={{ willChange: 'transform' }}
      >
        <path
          ref={pathRef}
          d="M0 190 L120 190 L120 140 L260 140 L260 190 L520 190 L520 60 L560 60 L560 190 L860 190 L860 100 L900 60 L940 100 L940 190 L1180 190 L1180 150 L1320 150 L1320 190 L1440 190"
          stroke="#181712"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
      </svg>

      {/* annotation callout pointing at the elevation drawing */}
      <div
        ref={annotation}
        className="pointer-events-none absolute bottom-[15.5rem] left-6 z-10 hidden items-center gap-0 md:flex md:bottom-[17rem] lg:left-10"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest2 text-ink/50">
          Fig. 01 — East Elevation Study
        </span>
        <span className="leader-line ml-2 h-px w-16 bg-ink/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-signal" />
      </div>

      <div ref={titleRef} className="relative z-10 flex flex-1 items-center">
        <div className="grid w-full gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10">
          {/* left column — copy */}
          <div>
            <p className="hero-meta mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-widest2 text-concrete">
              <span className="h-px w-8 bg-ink/30" />
              Architecture &amp; Interiors — New Delhi, India
            </p>

            <h1 className="font-display font-bold uppercase leading-[0.86] text-ink">
              <span className="block overflow-hidden">
                <span className="reveal-line block text-[16vw] lg:text-[7.2vw]">
                  Inderjeet Singh
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  className="reveal-line block text-[16vw] lg:text-[7.2vw]"
                  style={{ WebkitTextStroke: '1.5px #181712', color: 'transparent' }}
                >
                  <span className="text-signal" style={{ WebkitTextStroke: '1.5px #FF4D1C' }}>
                    /
                  </span>{' '}
                  Architect
                </span>
              </span>
            </h1>

            <p className="hero-meta mt-8 max-w-xl font-body text-xl leading-relaxed text-ink/75 md:text-2xl">
              Spaces drawn from site, light and silence — a small studio
              designing houses, workplaces and civic buildings across India
              since 1998.
            </p>

            {/* architectural dimension-line stat strip */}
            <div
              className="hero-dim mt-10 flex max-w-xl flex-wrap items-stretch gap-x-10 gap-y-5 border-y hairline py-5"
              style={{ transformOrigin: 'left center' }}
            >
              {DIMENSIONS.map((d, i) => (
                <div key={d.label} className="flex items-center gap-4">
                  {i !== 0 && <span className="hidden h-9 w-px bg-ink/15 sm:block" />}
                  <div>
                    <span className="font-display text-5xl font-bold text-ink md:text-6xl">{d.value}</span>
                    <span className="text-3xl text-signal md:text-4xl">+</span>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-widest2 text-concrete">{d.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Magnetic className="hero-cta" big>
                <button
                  data-cursor-big="true"
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className="focus-ring group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 font-mono text-xs uppercase tracking-widest2 text-paper transition-colors hover:bg-signal hover:text-ink"
                >
                  View Selected Work
                  <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </Magnetic>
              <Magnetic className="hero-cta">
                <button
                  data-cursor-big="true"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="focus-ring group inline-flex items-center gap-3 rounded-full border hairline px-7 py-4 font-mono text-xs uppercase tracking-widest2 text-ink transition-colors hover:border-ink"
                >
                  Start a Conversation
                  <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                </button>
              </Magnetic>
            </div>
            
          </div>

          {/* right column — signature drawing sheet */}
          <div
            ref={planRef}
            className="hidden rounded-2xl border hairline bg-paper/60 p-6 backdrop-blur-sm lg:block"
          >
            <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest2 text-ink/45">
              <span>Fig. 02 — Ground Floor Plan</span>
              <span>1 : 150</span>
            </div>

            <div className="relative w-full" style={{ paddingTop: `${(560 / 480) * 100}%` }}>
              <svg
                viewBox="0 0 480 560"
                className="absolute inset-0 h-full w-full"
                fill="none"
              >
                {/* exterior wall */}
                <rect x="60" y="60" width="360" height="400" stroke="#181712" strokeOpacity="0.5" strokeWidth="1.5" />
                {/* entrance opening */}
                <line x1="200" y1="460" x2="230" y2="460" stroke="#F4F1EA" strokeWidth="3" />
                <path d="M230 460 A30 30 0 0 1 200 430" stroke="#181712" strokeOpacity="0.3" strokeWidth="1" />

                {/* internal partitions */}
                <line x1="240" y1="60" x2="240" y2="260" stroke="#181712" strokeOpacity="0.28" strokeWidth="1" />
                <line x1="60" y1="260" x2="420" y2="260" stroke="#181712" strokeOpacity="0.28" strokeWidth="1" />

                {/* courtyard void */}
                <rect
                  x="190"
                  y="300"
                  width="100"
                  height="120"
                  stroke="#181712"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                {/* bottom dimension line */}
                <line x1="60" y1="495" x2="420" y2="495" stroke="#181712" strokeOpacity="0.35" strokeWidth="1" />
                <line x1="60" y1="486" x2="60" y2="504" stroke="#181712" strokeOpacity="0.35" strokeWidth="1" />
                <line x1="420" y1="486" x2="420" y2="504" stroke="#181712" strokeOpacity="0.35" strokeWidth="1" />

                {/* left dimension line */}
                <line x1="35" y1="60" x2="35" y2="460" stroke="#181712" strokeOpacity="0.35" strokeWidth="1" />
                <line x1="26" y1="60" x2="44" y2="60" stroke="#181712" strokeOpacity="0.35" strokeWidth="1" />
                <line x1="26" y1="460" x2="44" y2="460" stroke="#181712" strokeOpacity="0.35" strokeWidth="1" />
              </svg>

              {/* room labels — annotated over the plan */}
              {PLAN_LABELS.map((p, i) => (
                <span
                  key={p.label}
                  ref={(el) => (labelsRef.current[i] = el)}
                  className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap font-mono text-[9px] uppercase tracking-widest2 text-ink/55"
                  style={{ top: p.top, left: p.left }}
                >
                  <span className="h-1 w-1 rounded-full bg-signal" />
                  {p.label}
                </span>
              ))}

              {/* dimension value labels */}
              <span className="absolute bottom-[1%] left-1/2 -translate-x-1/2 font-mono text-[9px] text-ink/45">
                14.6 M
              </span>
              <span className="absolute left-[1%] top-1/2 -translate-y-1/2 -rotate-90 font-mono text-[9px] text-ink/45">
                11.2 M
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-cue relative z-10 flex items-end justify-between border-t hairline pt-4 font-mono text-xs uppercase tracking-widest2 text-ink/60">
        <span>Est. 1998</span>
        <span className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" className="scroll-arrow text-signal">
            <path d="M12 2 L18 12 L12 9 L6 12 Z" fill="currentColor" />
          </svg>
          Scroll — Sheet A-001
        </span>
      </div>
    </section>
  )
}