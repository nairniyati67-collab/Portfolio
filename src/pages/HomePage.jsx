import { AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import About from '../components/About'
import Contact from '../components/Contact'
import Education from '../components/Education'
import Experience from '../components/Experience'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import LoadingScreen from '../components/LoadingScreen'
import Navbar from '../components/Navbar'
import ParticleBackground from '../components/ParticleBackground'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import Stats from '../components/Stats'
import { navLinks } from '../data/portfolioData'
import { scrollToSection, useScrollSpy } from '../hooks/useScrollSpy'

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)
  const location = useLocation()
  const sectionIds = navLinks.map((link) => link.id)
  const activeSection = useScrollSpy(sectionIds)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isLoading && location.hash) {
      const id = location.hash.replace('#', '')
      setTimeout(() => scrollToSection(id), 300)
    }
  }, [isLoading, location.hash])

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <ParticleBackground />

      <div className="relative min-h-screen text-slate-900 transition-colors duration-300 dark:text-slate-100">
        <Navbar activeSection={activeSection} />
        <main>
          <Hero />
          <Stats />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
