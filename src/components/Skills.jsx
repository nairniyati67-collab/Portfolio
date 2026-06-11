import { motion } from 'framer-motion'
import {
  Brain,
  Cloud,
  Code2,
  Database,
  Layers,
  Monitor,
  Wrench,
} from 'lucide-react'
import { skillCategories } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const iconMap = {
  Code2,
  Layers,
  Database,
  Cloud,
  Brain,
  Monitor,
  Wrench,
}

function SkillIcon({ name }) {
  const Icon = iconMap[name] || Code2
  return <Icon size={24} className="text-white" />
}

export default function Skills() {
  return (
    <section id="skills" className="py-20" aria-label="Technical skills">
      <div className="section-container">
        <SectionHeading
          subtitle="Technical Skills"
          title="Tools & Technologies"
          description="A comprehensive toolkit for building scalable backend and AI systems"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: catIndex * 0.08, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="glass-card group relative overflow-hidden p-6 transition-all duration-300 hover:shadow-lg hover:shadow-accent-cyan/10"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 transition-opacity duration-300 group-hover:opacity-5`}
              />

              <div className="relative">
                <div
                  className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${category.color} p-3 shadow-lg`}
                >
                  <SkillIcon name={category.icon} />
                </div>

                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {category.title}
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: catIndex * 0.08 + skillIndex * 0.05 }}
                      className="rounded-lg border border-slate-200/50 bg-slate-100/50 px-3 py-1.5 text-sm font-medium text-slate-700 transition-all duration-300 group-hover:border-accent-cyan/30 group-hover:bg-accent-cyan/5 group-hover:text-accent-cyan dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-slate-200/50 dark:bg-white/10">
                  <motion.div
                    className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${70 + catIndex * 4}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + catIndex * 0.1, duration: 1, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
