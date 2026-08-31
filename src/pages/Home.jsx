import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Marquee from '../components/Marquee.jsx'
import About from '../components/About.jsx'
import Projects from '../components/Projects.jsx'
import ServicesTeaser from '../components/ServicesTeaser.jsx'
import Reviews from '../components/Reviews.jsx'
import AwardsPress from '../components/AwardsPress.jsx'
import CTABanner from '../components/CTABanner.jsx'
import useSeo from '../lib/useSeo.js'

const DARK_SECTIONS = new Set(['projects', 'awards', 'cta'])
const SECTION_IDS = ['hero', 'about', 'projects', 'services-teaser', 'reviews', 'awards', 'cta']

export default function Home() {
  const { setHomeDark } = useOutletContext()
  const [active, setActive] = useState('hero')

  useSeo({
    title: 'Architecture Studio',
    description:
      'Anand Atelier is a New Delhi architecture practice led by Kabir Anand, designing houses, workplaces and civic buildings across India since 2014.',
    path: '/',
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setHomeDark(DARK_SECTIONS.has(active))
  }, [active, setHomeDark])

  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Projects />
      <div id="services-teaser">
        <ServicesTeaser />
      </div>
      <Reviews />
      <div id="awards">
        <AwardsPress dark />
      </div>
      <div id="cta">
        <CTABanner />
      </div>
    </>
  )
}
