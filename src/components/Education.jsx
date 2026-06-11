import { motion } from 'framer-motion'
import { Award, BookOpen, Calendar, GraduationCap } from 'lucide-react'
import { education, futureSections } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const futureIconMap = { Award, BookOpen }

export default function Education() {
  return (
    <section id="education" className="py-20" aria-label="Education">
      <div className="section-container">
        <SectionHeading
          subtitle="Education"
          title="Academic Background"
          description="Strong foundation in computer engineering"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card mx-auto max-w-2xl p-8"
        >
          <div className="flex items-start gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-blue shadow-lg">
              <GraduationCap size={28} className="text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                {education.degree}
              </h3>
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={16} className="text-accent-cyan" />
                  {education.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award size={16} className="text-accent-cyan" />
                  CGPA: {education.cgpa}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {futureSections.map((section, index) => {
            const Icon = futureIconMap[section.icon] || Award
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card border-dashed p-6 text-center opacity-70"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-200/50 dark:bg-white/10">
                  <Icon size={22} className="text-slate-500 dark:text-slate-400" />
                </div>
                <h4 className="font-display font-semibold text-slate-700 dark:text-slate-300">
                  {section.title}
                </h4>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  {section.description}
                </p>
                <span className="mt-3 inline-block rounded-full bg-slate-200/50 px-3 py-1 text-xs font-medium text-slate-500 dark:bg-white/10 dark:text-slate-400">
                  Coming Soon
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
