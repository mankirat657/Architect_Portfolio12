import { Link } from 'react-router-dom'
import { Instagram, Linkedin, MessageCircle } from 'lucide-react'
import Magnetic from './Magnetic.jsx'

const COLUMNS = [
  {
    heading: 'Sitemap',
    links: [
      { to: '/', label: 'Home' },
      { to: '/work', label: 'Work' },
      { to: '/services', label: 'Services' },
      { to: '/about', label: 'Practice' },
      { to: '/contact', label: 'Contact' },
    ],
  },
  {
    heading: 'Studio',
    links: [
      { to: '/about', label: 'Awards & Press' },
      { to: '/services', label: 'How We Work' },
      { to: '/work', label: 'Project Index' },
      { to: '/contact', label: 'Start a Project' },
    ],
  },
]

const SOCIALS = [
  { icon: MessageCircle, href: 'https://wa.me/9990699705', label: 'WhatsApp' },
  { icon: Instagram, href: 'https://instagram.com/inder1435', label: 'Instagram' },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink px-6 pt-16 text-paper grid-sheet-dark md:px-10">
      <div className="relative mx-auto max-w-6xl border-t hairline-dark pt-12">
        <div className="grid grid-cols-1 gap-12 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="focus-ring font-display text-xl font-semibold uppercase tracking-widest2">
              InderJeet Singh
            </Link>
            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-paper/60">
              Inderjeet Singh is a New Delhi–based architect with over 25 years of experience, having started his practice in 1998. With more than 500 projects across India, the studio designs thoughtful residential, workplace, and civic spaces with a hands-on approach from concept to completion.

            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <Magnetic key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    data-cursor-big="true"
                    className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border hairline-dark text-paper/70 transition-colors hover:border-signal hover:text-signal"
                  >
                    <s.icon size={16} />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <p className="font-mono text-[10px] uppercase tracking-widest2 text-signal">{col.heading}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        className="focus-ring font-body text-sm text-paper/65 transition-colors hover:text-paper"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-widest2 text-signal">Studio</p>
            <address className="mt-4 space-y-1 font-body text-sm not-italic leading-relaxed text-paper/65">
              <p>3/63 Geeta Colony</p>
              <p>New Delhi, 110031, India</p>
              <p className="pt-2">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=mail2inderjeet@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring hover:text-paper"
                >
                  mail2inderjeet@gmail.com
                </a>
              </p>
              <p>
                <a href="tel:+919811022334" className="focus-ring hover:text-paper">
                  +91 99906 99705
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t hairline-dark py-6 font-mono text-[10px] uppercase tracking-widest2 text-paper/50 sm:flex-row">
          <span>&copy; {new Date().getFullYear()} Anand Atelier. All drawings reserved.</span>
          <Magnetic>
            <button
              onClick={() => {
                if (window.location.pathname === '/') {
                  document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
                } else {
                  window.location.href = '/'
                }
              }}
              data-cursor-big="true"
              className="focus-ring flex items-center gap-2 transition-colors hover:text-signal"
            >
              Back to Sheet A-000
              <span className="flex h-6 w-6 items-center justify-center rounded-full border hairline-dark">
                ↑
              </span>
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  )
}
