import { motion } from 'framer-motion'
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Lightbulb,
  Target,
  Zap,
} from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getShowcaseProject } from '../data/portfolioData'
import Navbar from '../components/Navbar'
import ParticleBackground from '../components/ParticleBackground'
import Footer from '../components/Footer'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getShowcaseProject(slug)

  if (!project) {
    return <Navigate to="/" replace />
  }

  const { caseStudy } = project

  return (
    <>
      <ParticleBackground />
      <div className="relative min-h-screen text-slate-900 transition-colors duration-300 dark:text-slate-100">
        <Navbar activeSection="projects" />

        <main className="pt-28 pb-16">
          {/* Hero */}
          <section className="section-container">
            <Link
              to="/#projects"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-accent-cyan dark:text-slate-400"
            >
              <ArrowLeft size={16} />
              Back to Portfolio
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="grid gap-10 lg:grid-cols-2 lg:items-center"
            >
              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-cyan">
                  Case Study
                </p>
                <h1 className="font-display text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
                  {project.title}
                </h1>
                <p className="mt-2 text-xl text-slate-600 dark:text-slate-400">{project.subtitle}</p>
                <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.tagline}
                </p>

                <p className="mt-4 text-sm font-medium text-accent-cyan">{project.role}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent-cyan hover:text-accent-cyan dark:border-white/20"
                    >
                      <Github size={16} />
                      View Source
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-blue px-5 py-2.5 text-sm font-semibold text-white"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className={`overflow-hidden rounded-2xl bg-gradient-to-br ${project.gradient}`}
              >
                {project.heroImage?.endsWith('.svg') ? (
                  <div className="flex h-72 items-center justify-center sm:h-80">
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      className="h-32 w-32 rounded-3xl bg-white/10 p-6 shadow-2xl backdrop-blur-sm"
                    />
                  </div>
                ) : (
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    className="h-72 w-full object-cover sm:h-80"
                  />
                )}
              </motion.div>
            </motion.div>
          </section>

          {/* Tech Stack */}
          <section className="section-container mt-16">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Tech Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-accent-cyan/20 bg-accent-cyan/5 px-4 py-2 text-sm font-medium text-accent-cyan"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Overview */}
          <section className="section-container mt-16">
            <div className="glass-card p-8">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Overview
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                {caseStudy.overview}
              </p>
            </div>
          </section>

          {/* Features */}
          <section className="section-container mt-16">
            <div className="mb-8 flex items-center gap-3">
              <Zap className="text-accent-cyan" size={24} />
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Key Features
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {caseStudy.features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-card p-6"
                >
                  <h3 className="font-display font-semibold text-slate-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {feature.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Architecture */}
          <section className="section-container mt-16">
            <div className="mb-8 flex items-center gap-3">
              <Layers className="text-accent-cyan" size={24} />
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Architecture
              </h2>
            </div>
            <div className="glass-card overflow-hidden">
              <pre className="overflow-x-auto bg-navy-950 p-6 font-mono text-sm leading-relaxed text-accent-cyan">
                {caseStudy.architecture}
              </pre>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {caseStudy.architectureLayers.map((layer) => (
                <div key={layer.layer} className="glass-card p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
                    {layer.layer}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{layer.tech}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Gallery */}
          {caseStudy.gallery?.length > 0 && (
            <section className="section-container mt-16">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Project Gallery
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {caseStudy.gallery.map((item) => (
                  <figure key={item.src} className="glass-card overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="h-48 w-full object-cover"
                      loading="lazy"
                    />
                    {item.caption && (
                      <figcaption className="px-4 py-2 text-center text-xs text-slate-500 dark:text-slate-400">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* Implementation */}
          <section className="section-container mt-16">
            <div className="mb-8 flex items-center gap-3">
              <Target className="text-accent-cyan" size={24} />
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Implementation Highlights
              </h2>
            </div>
            <ul className="space-y-3">
              {caseStudy.implementation.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-card flex gap-3 p-4"
                >
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent-cyan" />
                  <span className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </section>

          {/* Challenges */}
          <section className="section-container mt-16">
            <div className="mb-8 flex items-center gap-3">
              <Lightbulb className="text-accent-cyan" size={24} />
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Challenges & Solutions
              </h2>
            </div>
            <ul className="space-y-3">
              {caseStudy.challenges.map((item, i) => (
                <li
                  key={i}
                  className="flex gap-3 rounded-xl border border-slate-200/50 p-4 dark:border-white/10"
                >
                  <span className="font-bold text-accent-cyan">{i + 1}.</span>
                  <span className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Outcomes */}
          <section className="section-container mt-16">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Outcomes
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {caseStudy.outcomes.map((outcome, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-card p-5 text-center"
                >
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{outcome}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="section-container mt-16 text-center">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-blue px-8 py-3 font-semibold text-white shadow-lg shadow-accent-cyan/25 transition-transform hover:scale-105"
            >
              <ArrowLeft size={18} />
              Back to All Projects
            </Link>
          </section>
        </main>

        <Footer />
      </div>
    </>
  )
}
