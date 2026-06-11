import { motion } from 'framer-motion'
import { ArrowRight, Lock, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { clientProjects, showcaseProjects } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

function ShowcaseCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="glass-card group flex flex-col overflow-hidden"
    >
      <div className={`relative h-52 overflow-hidden bg-gradient-to-br ${project.gradient}`}>
        {project.heroImage?.endsWith('.svg') ? (
          <div className="flex h-full items-center justify-center">
            <img
              src={project.heroImage}
              alt={project.title}
              className="h-24 w-24 rounded-2xl bg-white/10 p-4 shadow-lg backdrop-blur-sm"
            />
          </div>
        ) : (
          <img
            src={project.heroImage}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-cyan">
            Personal Project
          </p>
          <h3 className="font-display text-xl font-bold text-white">{project.title}</h3>
          <p className="text-sm text-slate-300">{project.subtitle}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-slate-600 dark:text-slate-400">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 6 && (
            <span className="rounded-md px-2.5 py-1 text-xs text-slate-500">
              +{project.techStack.length - 6} more
            </span>
          )}
        </div>

        <ul className="mt-4 flex-1 space-y-2">
          {project.highlights.slice(0, 2).map((h, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-600 dark:text-slate-300">
              <span className="text-accent-cyan">▸</span>
              {h}
            </li>
          ))}
        </ul>

        <Link
          to={`/projects/${project.slug}`}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-blue px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-cyan/20 transition-transform hover:scale-[1.02]"
        >
          View Case Study
          <ArrowRight size={16} />
        </Link>
      </div>
    </motion.article>
  )
}

function ClientCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.12, duration: 0.6 }}
      className="glass-card relative flex flex-col overflow-hidden"
    >
      <div className={`flex h-32 items-center justify-center bg-gradient-to-br ${project.gradient}`}>
        <ShieldCheck size={48} className="text-white/40" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
          <Lock size={12} />
          Client Project • Confidential
        </span>

        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          {project.title}
        </h3>

        <p className="mt-2 text-sm font-medium text-accent-cyan">{project.role}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <ul className="mt-4 space-y-2">
          {project.achievements.map((a, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-600 dark:text-slate-300">
              <span className="text-accent-cyan">▸</span>
              {a}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-20" aria-label="Projects">
      <div className="section-container">
        <SectionHeading
          subtitle="Portfolio Showcase"
          title="Personal Projects"
          description="Full case studies with architecture, features, and technical breakdowns"
        />

        <div className="mb-20 grid gap-8 md:grid-cols-2">
          {showcaseProjects.map((project, index) => (
            <ShowcaseCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        <SectionHeading
          subtitle="Professional Experience"
          title="Client Projects"
          description="Brief overviews of enterprise work — details withheld for confidentiality"
        />

        <div className="grid gap-8 md:grid-cols-2">
          {clientProjects.map((project, index) => (
            <ClientCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
