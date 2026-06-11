import { motion } from 'framer-motion'
import { Download, ExternalLink, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { floatingTechIcons, personalInfo } from '../data/portfolioData'
import { scrollToSection } from '../hooks/useScrollSpy'

function Typewriter({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentRole.length) {
            setDisplayText(currentRole.slice(0, displayText.length + 1))
          } else {
            setTimeout(() => setIsDeleting(true), 2000)
          }
        } else if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1))
        } else {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % roles.length)
        }
      },
      isDeleting ? 50 : 100,
    )
    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex, roles])

  return (
    <span className="gradient-text">
      {displayText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity }}
        className="ml-0.5 inline-block"
      >
        |
      </motion.span>
    </span>
  )
}

const floatPositions = [
  { top: '10%', left: '5%' },
  { top: '20%', right: '8%' },
  { top: '60%', left: '3%' },
  { top: '70%', right: '5%' },
  { top: '40%', left: '8%' },
  { top: '15%', right: '15%' },
  { top: '75%', left: '12%' },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-16"
      aria-label="Hero section"
    >
      <div className="section-container w-full">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="order-2 lg:order-1"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-cyan"
            >
              Welcome to my portfolio
            </motion.p>

            <h1 className="font-display text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{' '}
              <span className="gradient-text">{personalInfo.name.split(' ')[0]}</span>
            </h1>

            <p className="mt-2 text-xl font-medium text-slate-700 dark:text-slate-300 sm:text-2xl">
              {personalInfo.title}
            </p>

            <p className="mt-4 h-8 text-lg font-medium sm:text-xl">
              <Typewriter roles={personalInfo.typewriterRoles} />
            </p>

            <p className="mt-6 max-w-lg text-slate-600 dark:text-slate-400">
              Building scalable RESTful APIs, microservices, and AI-powered backend systems
              with Python, FastAPI, and cloud-native technologies.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={personalInfo.resumeUrl}
                download="Niyati_Balkrishna_Nair_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-blue px-6 py-3 font-semibold text-white shadow-lg shadow-accent-cyan/25 transition-transform hover:scale-105"
              >
                <Download size={18} />
                Download Resume
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 rounded-xl border border-accent-cyan/50 px-6 py-3 font-semibold text-accent-cyan transition-all hover:bg-accent-cyan/10"
              >
                <ExternalLink size={18} />
                View Projects
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition-all hover:bg-slate-100 dark:border-white/20 dark:text-slate-300 dark:hover:bg-white/5"
              >
                <Mail size={18} />
                Contact Me
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
              <a href={`mailto:${personalInfo.email}`} className="hover:text-accent-cyan transition-colors">
                {personalInfo.email}
              </a>
              <span aria-hidden="true">•</span>
              <a href={`tel:${personalInfo.phone}`} className="hover:text-accent-cyan transition-colors">
                {personalInfo.phone}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative order-1 flex justify-center lg:order-2"
          >
            <div className="relative">
              {floatingTechIcons.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  className="absolute z-10 flex h-12 w-12 items-center justify-center rounded-xl glass-card text-xl shadow-lg"
                  style={floatPositions[index]}
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 4 + index * 0.5,
                    repeat: Infinity,
                    delay: tech.delay,
                    ease: 'easeInOut',
                  }}
                  title={tech.name}
                >
                  {tech.emoji}
                </motion.div>
              ))}

              <div className="relative">
                <motion.div
                  className="absolute -inset-4 rounded-full bg-gradient-to-br from-accent-cyan via-accent-blue to-accent-purple opacity-30 blur-2xl"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <div className="relative rounded-3xl bg-gradient-to-br from-accent-cyan via-accent-blue to-accent-purple p-1">
                  <img
                    src={personalInfo.profileImage}
                    alt={`${personalInfo.name} - Professional headshot`}
                    className="h-72 w-72 rounded-3xl object-cover object-top sm:h-80 sm:w-80 lg:h-96 lg:w-96"
                    width={384}
                    height={384}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
