import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function ScrollProgress() {
  const bar = useRef(null)

  useEffect(() => {
    const set = gsap.quickTo(bar.current, 'scaleX', { duration: 0.15, ease: 'power2.out' })
    const onScroll = () => {
      const h = document.documentElement
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1)
      set(scrolled)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      ref={bar}
      className="scroll-progress w-full"
      style={{ transform: 'scaleX(0)' }}
      aria-hidden="true"
    />
  )
}
