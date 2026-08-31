import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSearchParams } from 'react-router-dom'
import { MessageCircle, Instagram, Mail, MapPin, Phone, ArrowUpRight, Facebook } from 'lucide-react'
import Magnetic from './Magnetic.jsx'

gsap.registerPlugin(ScrollTrigger)

// Wire this up to a form backend (Formspree, Getform, Basin...) for direct inbox
// delivery. Until then, submissions fall back to opening the visitor's mail
// client with the enquiry pre-filled, so the form always works with zero setup.
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || ''
const STUDIO_EMAIL = 'mail2inderjeet@gmail.com'

const CHANNELS = [
  {
    id: 'whatsapp',
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+91 99906 99705',
    href: 'https://wa.me/9990699705?text=Hi%20Inderjeet Singh%2C%20I%27d%20like%20to%20talk%20about%20a%20project.',
    note: 'Fastest way to reach the studio directly.',
  },
  {
    id: 'call',
    icon: Phone,
    label: 'Call the Studio',
    value: '+91 99906 99705',
    href: 'tel:+9990699705',
    note: 'Mon–Sat, 10am – 6:30pm IST.',
  },
  {
    id: 'mail',
    icon: Mail,
    label: 'Email',
    value: STUDIO_EMAIL,
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${STUDIO_EMAIL}&su=Project%20Enquiry`,
    note: 'Best for briefs, drawings and formal enquiries.',
  },
  {
    id: 'instagram',
    icon: Instagram,
    label: 'Instagram',
    value: '@inder1435',
    href: 'https://instagram.com/inder1435',
    note: 'Process shots, site visits, work in progress.',
  },
  {
    id: 'facebook',
    icon: Facebook,
    label: 'Facebook',
    value: '@inder1435',
    href: 'https://www.facebook.com/inderjeet.singh.858642?sfnsn=wiwspwa&mibextid=RUbZ1f',
    note: 'Process shots, site visits, work in progress.',
  },
 
]

export default function Contact() {
  const root = useRef(null)
  const [searchParams] = useSearchParams()
  const projectRef = searchParams.get('project')

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '',
    message: projectRef ? `Enquiring about a project like: ${projectRef}\n\n` : '',
  })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 78%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    if (FORM_ENDPOINT) {
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(form),
        })

        if (!res.ok) throw new Error('Form submission failed')

        setStatus('sent')
        return
      } catch (err) {
        setStatus('error')
        return
      }
    }

    // No backend configured — open Gmail with a pre-filled enquiry
    const body = `Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Budget: ${form.budget}

${form.message}`

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      STUDIO_EMAIL
    )}&su=${encodeURIComponent(
      'Project Enquiry — via website'
    )}&body=${encodeURIComponent(body)}`

    window.open(gmailUrl, '_blank')

    setStatus('sent')
  }

  return (
    <section id="contact" ref={root} className="relative overflow-hidden bg-ink px-6 py-28 text-paper grid-sheet-dark md:px-10 md:py-36">
      <div
        className="pointer-events-none absolute -left-24 top-0 h-[26rem] w-[26rem] rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(255,77,28,0.22) 0%, transparent 70%)' }}
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="contact-reveal mb-16 flex items-end justify-between border-b hairline-dark pb-4">
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest2 text-paper/60">
            Sheet A-300 — Contact &amp; Site Plan
          </h2>
          <span className="hidden font-mono text-[11px] uppercase tracking-widest2 text-concreteLight md:block">
            New Delhi, India
          </span>
        </div>

        <p className="contact-reveal max-w-2xl font-display text-4xl font-semibold uppercase leading-[1.05] md:text-6xl">
          Have a site.
          <br />
          Let&rsquo;s <span className="relative text-signal">
            draw
            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 8" preserveAspectRatio="none">
              <path d="M0 5 Q 50 -2 100 5" stroke="#FF4D1C" strokeWidth="2" fill="none" />
            </svg>
          </span> something on it.
        </p>
        
        <div className="mt-16 grid grid-cols-1 gap-14 md:grid-cols-12">
          {/* channels legend */}
          <div className="md:col-span-5">
            <p className="contact-reveal mb-4 font-mono text-[10px] uppercase tracking-widest2 text-concreteLight">
              Legend — Contact Channels
            </p>
            <ul className="contact-reveal divide-y hairline-dark border-y hairline-dark">
              {CHANNELS.map((c) => (
                <li key={c.id}>
                  <a
                    href={c.href}
                    target={c.id === 'call' ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    data-cursor-big="true"
                    className="focus-ring group flex items-center gap-4 py-5 transition-colors hover:bg-paper/5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border hairline-dark text-signal transition-all duration-300 group-hover:scale-110 group-hover:bg-signal group-hover:text-ink">
                      <c.icon size={18} />
                    </span>
                    <span className="flex-1">
                      <span className="block font-display text-base font-semibold uppercase tracking-wide">
                        {c.label}
                      </span>
                      <span className="block font-mono text-xs text-concreteLight">{c.value}</span>
                      <span className="mt-0.5 block font-body text-xs text-concreteLight/80">{c.note}</span>
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-concreteLight opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div className="contact-reveal mt-8 overflow-hidden border hairline-dark">
              <iframe
                title="Inder Jeet Singh location map"
                src="https://www.google.com/maps?q=28.6535631,77.2714394&z=18&output=embed"
                width="100%"
                height="220"
                style={{
                  border: 0,
                  filter: "grayscale(1) invert(0.92) contrast(0.85)",
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* enquiry form */}
          <div className="md:col-span-7">
            <p className="contact-reveal mb-4 font-mono text-[10px] uppercase tracking-widest2 text-concreteLight">
              Note — Project Enquiry Form
            </p>
            {status === 'sent' ? (
              <div className="contact-reveal flex min-h-[280px] flex-col justify-center border hairline-dark p-8">
                <p className="font-display text-2xl font-semibold uppercase">Received.</p>
                <p className="mt-3 max-w-sm font-body text-paper/70">
                  Thanks — the studio will get back to you within two working
                  days. For anything urgent, use WhatsApp or call instead.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="contact-reveal space-y-8 border hairline-dark p-6 md:p-8">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest2 text-concreteLight">
                      Name
                    </span>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="focus-ring w-full border-b hairline-dark bg-transparent pb-2 font-body text-paper outline-none transition-colors placeholder:text-concrete focus:border-signal"
                      placeholder="Your full name"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest2 text-concreteLight">
                      Email
                    </span>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="focus-ring w-full border-b hairline-dark bg-transparent pb-2 font-body text-paper outline-none transition-colors placeholder:text-concrete focus:border-signal"
                      placeholder="you@email.com"
                    />
                  </label>
                </div>
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest2 text-concreteLight">
                      Phone (optional)
                    </span>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="focus-ring w-full border-b hairline-dark bg-transparent pb-2 font-body text-paper outline-none transition-colors placeholder:text-concrete focus:border-signal"
                      placeholder="+91"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest2 text-concreteLight">
                      Rough Budget (optional)
                    </span>
                    <input
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="focus-ring w-full border-b hairline-dark bg-transparent pb-2 font-body text-paper outline-none transition-colors placeholder:text-concrete focus:border-signal"
                      placeholder="e.g. ₹80L – ₹1.2Cr"
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-widest2 text-concreteLight">
                    Tell us about the site &amp; brief
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="focus-ring w-full resize-none border-b hairline-dark bg-transparent pb-2 font-body text-paper outline-none transition-colors placeholder:text-concrete focus:border-signal"
                    placeholder="Plot size, location, rough budget, timeline..."
                  />
                </label>
                {status === 'error' && (
                  <p className="font-body text-sm text-signal">
                    Something went wrong sending that. Please try again, or reach us directly on WhatsApp.
                  </p>
                )}
                <Magnetic big>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    data-cursor-big="true"
                    className="focus-ring group inline-flex items-center gap-3 rounded-full bg-signal px-7 py-3 font-mono text-[11px] uppercase tracking-widest2 text-ink transition-colors hover:bg-paper disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Sending…' : 'Submit Enquiry'}
                    <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </Magnetic>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
