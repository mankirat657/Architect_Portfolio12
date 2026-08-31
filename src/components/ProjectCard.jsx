import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ project, index, dark = true }) {
  const border = dark ? 'hairline-dark' : 'hairline'
  return (
    <Link
      to={`/work/${project.slug}`}
      data-cursor-big="true"
      className={`project-card focus-ring group relative aspect-[4/3] overflow-hidden border-b border-r ${border} ${
        dark ? 'bg-charcoal' : 'bg-paperDim'
      } block text-left`}
    >
      <div className="mask-reveal absolute inset-0">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full scale-110 object-cover opacity-60 grayscale transition-all duration-[900ms] ease-out group-hover:scale-100 group-hover:opacity-90 group-hover:grayscale-0"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />

      <div className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest2 text-signal">
        <span className="text-concreteLight">{String(index + 1).padStart(2, '0')}</span>
        {project.sheet}
      </div>
      <div className={`absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border ${border} text-paper opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:bg-signal group-hover:border-signal group-hover:text-ink group-hover:rotate-45`}>
        <ArrowUpRight size={16} />
      </div>

      <div className="absolute inset-x-5 bottom-5 transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <p className="font-mono text-[10px] uppercase tracking-widest2 text-concreteLight">
          {project.type} — {project.location} — {project.year}
        </p>
        <h3 className="mt-1 font-display text-2xl font-semibold uppercase leading-tight text-paper md:text-3xl">
          {project.title}
        </h3>
      </div>

      <span className="pointer-events-none absolute inset-0 border border-signal/0 transition-colors duration-300 group-hover:border-signal/40" />
    </Link>
  )
}
