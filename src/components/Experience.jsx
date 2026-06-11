import { motion } from 'framer-motion'
import { Briefcase, Building2, GraduationCap } from 'lucide-react'
import { experiences } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const companyIcons = {
  'IT Idol Technologies': Building2,
  'Softpulse Infotech': GraduationCap,
}

export default function Experience() {
  return (
    <section id="experience" className="py-20" aria-label="Work experience">
      <div className="section-container">
        <SectionHeading
          subtitle="Experience"
          title="Professional Journey"
          description="Building enterprise-grade systems and growing as a backend engineer"
        />

        <div className="relative mx-auto max-w-3xl">
          <div
            className="absolute left-6 top-0 hidden h-full w-0.5 bg-gradient-to-b from-accent-cyan via-accent-blue to-accent-purple md:left-1/2 md:block md:-translate-x-px"
            aria-hidden="true"
          />

          {experiences.map((exp, index) => {
            const Icon = companyIcons[exp.company] || Briefcase
            const isEven = index % 2 === 0

            return (
              <motion.div
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative mb-12 flex flex-col md:flex-row ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="hidden w-1/2 md:block" />

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`glass-card relative w-full p-6 md:w-1/2 ${
                    isEven ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'
                  }`}
                >
                  <div
                    className={`absolute top-6 hidden h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-cyan to-accent-blue shadow-lg md:flex ${
                      isEven ? '-right-6' : '-left-6'
                    }`}
                  >
                    <Icon size={22} className="text-white" />
                  </div>

                  <div className="mb-4 flex items-start gap-3 md:hidden">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-cyan to-accent-blue">
                      <Icon size={18} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="text-accent-cyan">{exp.company}</p>
                    </div>
                  </div>

                  <div className="hidden md:block">
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="text-accent-cyan">{exp.company}</p>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <span>{exp.period}</span>
                    <span aria-hidden="true">•</span>
                    <span className="rounded-full bg-accent-cyan/10 px-2 py-0.5 text-xs font-medium text-accent-cyan">
                      {exp.type}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-3">
                    {exp.highlights.map((highlight, hIndex) => (
                      <motion.li
                        key={hIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: hIndex * 0.08 }}
                        className="flex gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                        {highlight}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
