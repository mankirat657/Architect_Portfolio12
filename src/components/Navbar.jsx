import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import Magnetic from './Magnetic.jsx'

const LINKS = [
  { to: '/about', label: 'About', sheet: 'A-001' },
  { to: '/work', label: 'Work', sheet: 'A-100' },
  { to: '/services', label: 'Services', sheet: 'A-150' },
  { to: '/contact', label: 'Contact', sheet: 'A-300' },
]

export default function Navbar({ dark }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [location.pathname])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (!menuRef.current) return
    const items = menuRef.current.querySelectorAll('.mobile-link')
    if (open) {
      gsap.fromTo(
        items,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.5, stagger: 0.07, ease: 'power3.out', delay: 0.15 }
      )
    }
  }, [open])

  const goHome = () => {
    setOpen(false)
    if (location.pathname === '/') {
      document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/')
    }
  }

  // the mobile menu is always a dark ink panel, regardless of page theme,
  // so once it's open the header's own icons/text must go light too —
  // otherwise a light-theme page renders a dark X on a dark panel and it vanishes
  const textCol = dark || open ? 'text-paper' : 'text-ink'

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 backdrop-blur-md transition-colors duration-300 sm:px-6 sm:py-5 md:px-10 ${textCol}`}
        style={{
          paddingTop: 'max(env(safe-area-inset-top), 1rem)',
          background: open
            ? 'transparent'
            : scrolled
            ? dark
              ? 'rgba(24,23,18,0.55)'
              : 'rgba(237,232,221,0.55)'
            : 'transparent',
          borderBottom:
            scrolled && !open ? `1px solid ${dark ? 'rgba(237,232,221,0.12)' : 'rgba(24,23,18,0.1)'}` : '1px solid transparent',
        }}
      >
        <button
          onClick={goHome}
          className="focus-ring font-display w-28 text-xs font-semibold tracking-widest2 uppercase sm:text-sm"
        >
          <img src={'/space interiors logo.png'} alt="" />
        </button>

        <nav className="hidden items-center gap-6 font-mono text-[11px] uppercase tracking-widest2 lg:flex lg:gap-8">
          {LINKS.map((l) => {
            const isActive = location.pathname === l.to || location.pathname.startsWith(`${l.to}/`)
            return (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`focus-ring group relative pb-1 transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-55 hover:opacity-100'
                }`}
              >
                <span className="mr-1.5 text-signal">{l.sheet}</span>
                {l.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px bg-current transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            )
          })}
        </nav>

        {/* CTA pill: desktop nav only. It has a full-width equivalent
            inside the mobile menu below, so nothing is lost on small screens. */}
        <Magnetic className="hidden lg:block">
          <Link
            to="/contact"
            className="focus-ring rounded-full border border-current px-5 py-2 font-mono text-[11px] uppercase tracking-widest2 transition-colors hover:bg-signal hover:border-signal hover:text-ink"
          >
            Start a Project
          </Link>
        </Magnetic>

        <button
          className="focus-ring relative z-10 -mr-2 p-2 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <div
        ref={menuRef}
        className={`fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink px-6 text-paper transition-transform duration-500 grid-sheet-dark sm:px-8 lg:hidden ${
          open ? 'translate-y-0' : '-translate-y-full pointer-events-none'
        }`}
        style={{
          paddingTop: 'max(env(safe-area-inset-top), 1.5rem)',
          paddingBottom: 'max(env(safe-area-inset-bottom), 1.5rem)',
        }}
      >
        <div className="flex min-h-full flex-col justify-center gap-4 py-20 sm:gap-6">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="mobile-link focus-ring flex items-baseline gap-3 text-left font-display text-2xl sm:text-3xl"
          >
            <span className="font-mono text-xs text-signal sm:text-sm">A-000</span>
            Home
          </Link>
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="mobile-link focus-ring flex items-baseline gap-3 text-left font-display text-2xl sm:text-3xl"
            >
              <span className="font-mono text-xs text-signal sm:text-sm">{l.sheet}</span>
              {l.label}
            </Link>
          ))}

          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mobile-link focus-ring mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-paper/40 px-6 py-3 font-mono text-xs uppercase tracking-widest2 text-paper transition-colors hover:border-signal hover:bg-signal hover:text-ink sm:mt-6"
          >
            Start a Project
          </Link>
        </div>
      </div>
    </>
  )
}