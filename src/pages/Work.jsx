import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import CTABanner from '../components/CTABanner.jsx'
import projects, { categories } from '../data/projects.js'
import useSeo from '../lib/useSeo.js'

export default function Work() {
  const [filter, setFilter] = useState('All')

  useSeo({
    title: 'Work',
    description:
      'Selected residential, workplace, civic, heritage and industrial projects designed and built by Anand Atelier across India.',
    path: '/work',
  })

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <>
      <PageHero
        sheet="A-100"
        kicker="Project Index"
        title="Selected Work"
        description="Nine projects, six states, one small studio — residential, workplace, civic, heritage and industrial work, all designed and supervised directly by the practice."
        dark={false}
      />

      <section className="relative bg-ink px-6 pb-28 text-paper grid-sheet-dark md:px-10 md:pb-36">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-wrap gap-2 border-b hairline-dark pb-10 pt-10">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                data-cursor-big="true"
                className={`focus-ring rounded-full border hairline-dark px-4 py-2 font-mono text-[10px] uppercase tracking-widest2 transition-colors ${
                  filter === c ? 'bg-signal border-signal text-ink' : 'text-paper/70 hover:text-paper'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden border hairline-dark md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} dark />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-10 font-body text-paper/60">No projects filed under this category yet.</p>
          )}
        </div>
      </section>

      <CTABanner />
    </>
  )
}
