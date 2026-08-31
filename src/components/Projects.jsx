import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import projects from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  const root = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.project-card').forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 50,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 88%' },
        })
        gsap.to(card.querySelector('.mask-reveal'), {
          clipPath: 'inset(0 0 0 0)',
          duration: 1,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: card, start: 'top 88%' },
        })
      })
      gsap.from('.projects-head', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" ref={root} className="relative bg-ink px-6 py-28 text-paper grid-sheet-dark md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="projects-head mb-16 flex flex-wrap items-end justify-between gap-4 border-b hairline-dark pb-4">
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest2 text-paper/60">
            Sheet A-100 — Project Index
          </h2>
          <div className="flex items-center gap-6">
            <span className="hidden font-mono text-[11px] uppercase tracking-widest2 text-concreteLight md:block">
              {projects.length} Drawings on File
            </span>
            <Link
              to="/work"
              data-cursor-big="true"
              className="focus-ring group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest2 text-signal"
            >
              View Full Index
              <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden border hairline-dark md:grid-cols-2">
          {projects.slice(0, 6).map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} dark />
          ))}
        </div>
      </div>
    </section>
  )
}
