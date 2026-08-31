import { useEffect, useRef, useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand } from 'lucide-react'
import { getProjectBySlug, getAdjacentProjects } from '../data/projects.js'
import Magnetic from '../components/Magnetic.jsx'
import Lightbox from '../components/Lightbox.jsx'
import useSeo from '../lib/useSeo.js'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)
  const root = useRef(null)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  useSeo({
    title: project ? project.title : 'Project Not Found',
    description: project ? project.blurb : undefined,
    path: `/work/${slug}`,
    image: project ? project.image : undefined,
  })

  useEffect(() => {
    if (!project) return
    const ctx = gsap.context(() => {
      gsap.from('.pd-reveal', {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.1,
      })
    }, root)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug])

  // reset lightbox whenever the project itself changes (prev/next nav)
  useEffect(() => {
    setLightboxIndex(null)
  }, [slug])

  if (!project) return <Navigate to="/work" replace />

  const { prev, next } = getAdjacentProjects(slug)
  const gallery = project.gallery?.length ? project.gallery : [project.image]

  const specs = [
    ['Client', project.client],
    ['Type', project.type],
    ['Location', project.location],
    ['Year', project.year],
    ['Area', project.area],
    ['Duration', project.duration],
    ['Scale', project.scale],
  ]

  return (
    <div ref={root} className="bg-ink text-paper">
      <section className="relative overflow-hidden pt-28 md:pt-32">
        <button
          onClick={() => setLightboxIndex(0)}
          className="pd-reveal focus-ring group relative block aspect-[16/10] w-full overflow-hidden border-y hairline-dark md:aspect-[21/9]"
          aria-label="Open full-size image"
        >
          <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
          <div className="absolute left-6 top-6 rounded-full border hairline-dark bg-ink/70 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest2 text-signal md:left-10 md:top-8">
            {project.sheet}
          </div>
          <div className="absolute right-6 top-6 flex items-center gap-2 rounded-full border hairline-dark bg-ink/70 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest2 text-paper/70 opacity-0 transition-opacity group-hover:opacity-100 md:right-10 md:top-8">
            <Expand size={12} /> View Full Size
          </div>
        </button>
      </section>

      <section className="relative px-6 py-16 grid-sheet-dark md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Link
            to="/work"
            data-cursor-big="true"
            className="pd-reveal focus-ring mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest2 text-concreteLight transition-colors hover:text-signal"
          >
            <ArrowLeft size={14} /> Back to Project Index
          </Link>

          <p className="pd-reveal font-mono text-[10px] uppercase tracking-widest2 text-concreteLight">
            {project.type} — {project.location} — {project.year}
          </p>
          <h1 className="pd-reveal mt-3 max-w-4xl font-display text-4xl font-semibold uppercase leading-[1.05] md:text-6xl">
            {project.title}
          </h1>
          <p className="pd-reveal mt-6 max-w-2xl font-serif text-xl leading-relaxed text-paper/75 md:text-2xl">
            {project.blurb}
          </p>

          <div className="mt-16 grid grid-cols-1 gap-14 md:grid-cols-12">
            <div className="pd-reveal md:col-span-8">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-widest2 text-signal">Sheet Notes</p>
              <p className="max-w-2xl font-body leading-relaxed text-paper/75">{project.detail}</p>

              <div className="mt-10 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border hairline-dark px-3 py-1 font-mono text-[10px] uppercase tracking-widest2 text-concreteLight"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pd-reveal md:col-span-4">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-widest2 text-signal">Project Data</p>
              <dl className="space-y-4 border-t hairline-dark pt-6 font-mono text-[11px] uppercase tracking-widest2">
                {specs.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 border-b hairline-dark pb-2">
                    <dt className="text-concreteLight">{k}</dt>
                    <dd className="text-right text-paper">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-widest2 text-concreteLight">
                  Services Provided
                </p>
                <ul className="space-y-2">
                  {project.services.map((s) => (
                    <li key={s} className="flex items-center gap-2 font-body text-sm text-paper/70">
                      <span className="h-1 w-1 shrink-0 rounded-full bg-signal" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              <Magnetic className="mt-10 block w-fit" big>
                <Link
                  to={`/contact?project=${encodeURIComponent(project.title)}`}
                  data-cursor-big="true"
                  className="focus-ring group inline-flex items-center gap-2.5 rounded-full bg-signal px-6 py-3 font-mono text-[11px] uppercase tracking-widest2 text-ink transition-colors hover:bg-paper"
                >
                  Enquire About a Similar Project
                  <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Magnetic>
            </div>
          </div>

          {gallery.length > 1 && (
            <div className="pd-reveal mt-20">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-widest2 text-signal">Drawing Set</p>
                <p className="font-mono text-[10px] uppercase tracking-widest2 text-concreteLight">
                  {gallery.length} {gallery.length === 1 ? 'Image' : 'Images'} — Click to Expand
                </p>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {gallery.map((src, i) => (
                  <button
                    key={src + i}
                    onClick={() => setLightboxIndex(i)}
                    className="focus-ring group relative overflow-hidden border hairline-dark text-left"
                    aria-label={`Open image ${i + 1} of ${gallery.length}`}
                  >
                    <img
                      src={src}
                      alt={`${project.title} — view ${i + 1}`}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-ink/0 transition-colors group-hover:bg-ink/20" />
                    <span className="absolute bottom-3 left-3 rounded-full border hairline-dark bg-ink/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest2 text-paper opacity-0 transition-opacity group-hover:opacity-100">
                      Fig. {String(i + 1).padStart(2, '0')}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="border-t hairline-dark px-6 py-10 md:px-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Link
            to={`/work/${prev.slug}`}
            data-cursor-big="true"
            className="focus-ring group flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest2 text-concreteLight transition-colors hover:text-signal"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
            <span className="hidden sm:inline">Prev — {prev.title}</span>
            <span className="sm:hidden">Prev</span>
          </Link>
          <Link
            to="/work"
            className="focus-ring font-mono text-[11px] uppercase tracking-widest2 text-signal"
          >
            Index
          </Link>
          <Link
            to={`/work/${next.slug}`}
            data-cursor-big="true"
            className="focus-ring group flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest2 text-concreteLight transition-colors hover:text-signal"
          >
            <span className="hidden sm:inline">Next — {next.title}</span>
            <span className="sm:hidden">Next</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <Lightbox
        images={gallery}
        index={lightboxIndex}
        title={project.title}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  )
}