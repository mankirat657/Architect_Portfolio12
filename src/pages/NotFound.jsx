import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Magnetic from '../components/Magnetic.jsx'
import useSeo from '../lib/useSeo.js'

export default function NotFound() {
  useSeo({
    title: 'Sheet Not Found',
    description: 'This page could not be found.',
    path: '/404',
  })

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-paper px-6 py-32 text-center grid-sheet md:px-10">
      <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[40vw] font-semibold leading-none text-ink/[0.04] md:text-[24rem]">
        404
      </span>
      <div className="relative">
        <p className="font-mono text-[11px] uppercase tracking-widest2 text-signal">Sheet Missing — Rev. N/A</p>
        <h1 className="mt-4 font-display text-4xl font-semibold uppercase leading-tight text-ink md:text-6xl">
          This page isn&rsquo;t on file.
        </h1>
        <p className="mx-auto mt-4 max-w-md font-body text-ink/70">
          The drawing you&rsquo;re looking for doesn&rsquo;t exist, or it moved. Try the project index or head back home.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Magnetic big>
            <Link
              to="/"
              data-cursor-big="true"
              className="focus-ring group inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3 font-mono text-[11px] uppercase tracking-widest2 text-paper transition-colors hover:bg-signal hover:text-ink"
            >
              Back to Home
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Magnetic>
          <Magnetic>
            <Link
              to="/work"
              data-cursor-big="true"
              className="focus-ring inline-flex items-center gap-2.5 rounded-full border hairline px-6 py-3 font-mono text-[11px] uppercase tracking-widest2 text-ink transition-colors hover:border-ink"
            >
              View Project Index
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  )
}
