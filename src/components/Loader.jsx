import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Loader({ onDone }) {
  const root = useRef(null)
  const line = useRef(null)
  const label = useRef(null)
  const pct = useRef(null)
  const counter = useRef({ val: 0 })

  useEffect(() => {
    const tl = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
      onComplete: () => {
        gsap.to(root.current, {
          yPercent: -100,
          duration: 0.9,
          ease: 'power4.inOut',
          onComplete: onDone,
        })
      },
    })

    tl.set(line.current, { scaleX: 0, transformOrigin: 'left center' })
      .to(label.current, { opacity: 1, duration: 0.4 })
      .to(
        counter.current,
        {
          val: 100,
          duration: 1.1,
          onUpdate: () => {
            if (pct.current) pct.current.textContent = String(Math.round(counter.current.val)).padStart(3, '0')
          },
        },
        '<'
      )
      .to(line.current, { scaleX: 1, duration: 1.1 }, '<')
      .to(label.current, { opacity: 0.4, duration: 0.3 }, '-=0.1')

    return () => tl.kill()
  }, [onDone])

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink px-6 text-paper"
    >
      <div
        ref={label}
        className="mb-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center font-mono text-[9px] tracking-wider uppercase opacity-0 sm:text-[11px] sm:tracking-widest2"
      >
        <span>
          <span className="hidden sm:inline">Sheet A-000 — Loading Drawing Set</span>
          <span className="sm:hidden">Loading Drawing Set</span>
        </span>
        <span className="text-signal">
          <span ref={pct}>000</span>%
        </span>
      </div>
      <div className="relative h-px w-full max-w-64 overflow-hidden bg-paper/20 md:max-w-96">
        <div ref={line} className="absolute inset-0 bg-signal" />
      </div>
    </div>
  )
}