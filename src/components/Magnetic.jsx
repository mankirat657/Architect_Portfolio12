import { useRef } from 'react'
import gsap from 'gsap'

export default function Magnetic({ children, strength = 0.35, className = '', big = false, ...props }) {
  const el = useRef(null)

  const onMove = (e) => {
    const rect = el.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(el.current, { x: x * strength, y: y * strength, duration: 0.4, ease: 'power3.out' })
  }
  const onLeave = () => {
    gsap.to(el.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' })
  }

  return (
    <span
      ref={el}
      className={`magnetic ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor-big={big ? 'true' : undefined}
      {...props}
    >
      {children}
    </span>
  )
}
