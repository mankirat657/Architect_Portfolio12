import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  const crossH = useRef(null)
  const crossV = useRef(null)
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)
  const [enabled, setEnabled] = useState(false)

  // detect pointer support once, before we ever try to render/animate the crosshair
  useEffect(() => {
    setEnabled(window.matchMedia('(pointer: fine)').matches)
  }, [])

  // only wire up GSAP once `enabled` is true and the crosshair nodes actually exist in the DOM
  useEffect(() => {
    if (!enabled || !crossH.current) return

    const crossHY = gsap.quickTo(crossH.current, 'y', { duration: 0.3, ease: 'power3.out' })
    const crossVX = gsap.quickTo(crossV.current, 'x', { duration: 0.3, ease: 'power3.out' })
    const dotX = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3.out' })
    const dotY = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3.out' })
    const ringX = gsap.quickTo(ring.current, 'x', { duration: 0.4, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring.current, 'y', { duration: 0.4, ease: 'power3.out' })
    const labelX = gsap.quickTo(label.current, 'x', { duration: 0.2, ease: 'power3.out' })
    const labelY = gsap.quickTo(label.current, 'y', { duration: 0.2, ease: 'power3.out' })

    const onMove = (e) => {
      const x = e.clientX
      const y = e.clientY

      crossHY(y)
      crossVX(x)
      dotX(x)
      dotY(y)
      ringX(x)
      ringY(y)
      labelX(Math.min(x + 18, window.innerWidth - 108))
      labelY(y - 30)

      if (label.current) {
        label.current.textContent = `X ${String(Math.round(x)).padStart(4, '0')}  Y ${String(
          Math.round(y)
        ).padStart(4, '0')}`
      }
    }

    const onOver = (e) => {
      const target = e.target.closest('a, button, [role="button"], input, textarea')
      if (target) {
        gsap.to(ring.current, { scale: target.dataset.cursorBig ? 2.4 : 1.6, duration: 0.3, ease: 'power3.out' })
        gsap.to(dot.current, { scale: 0, duration: 0.2 })
      }
    }
    const onOut = (e) => {
      const target = e.target.closest('a, button, [role="button"], input, textarea')
      if (target) {
        gsap.to(ring.current, { scale: 1, duration: 0.3, ease: 'power3.out' })
        gsap.to(dot.current, { scale: 1, duration: 0.2 })
      }
    }
    const onDown = () => gsap.to([dot.current, ring.current], { scale: '-=0.25', duration: 0.15 })
    const onUp = () => gsap.to([dot.current, ring.current], { scale: '+=0.25', duration: 0.15 })

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    gsap.to([crossH.current, crossV.current, dot.current, ring.current, label.current], {
      opacity: 1,
      duration: 0.4,
      delay: 0.3,
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div
        ref={crossH}
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-px bg-signal/30 opacity-0"
      />
      <div
        ref={crossV}
        className="pointer-events-none fixed inset-y-0 left-0 z-[70] w-px bg-signal/30 opacity-0"
      />
      <div
        ref={dot}
        className="cursor-dot pointer-events-none fixed left-0 top-0 z-[70] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal opacity-0"
      />
      <div
        ref={ring}
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[70] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-signal opacity-0 mix-blend-difference"
      />
      <div
        ref={label}
        className="pointer-events-none fixed left-0 top-0 z-[70] whitespace-nowrap rounded-sm bg-ink px-2 py-1 font-mono text-[10px] tracking-wider text-signal opacity-0"
      >
        X 0000  Y 0000
      </div>
    </>
  )
}
