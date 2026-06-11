import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { aboutSummary } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="py-20" aria-label="About me">
      <div className="section-container">
        <SectionHeading
          subtitle="About Me"
          title="Crafting Intelligent Backend Solutions"
          description="Passionate about building production-grade systems that scale"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-card relative overflow-hidden p-8 sm:p-10"
        >
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent-cyan/10 blur-2xl" />
          <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-accent-purple/10 blur-2xl" />

          <div className="relative space-y-6">
            {aboutSummary.paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="text-lg leading-relaxed text-slate-600 dark:text-slate-300"
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-3 pt-4"
            >
              {[
                '1+ Year Experience',
                'REST APIs & Microservices',
                'Azure & Kubernetes',
                'LLM Integrations',
              ].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent-cyan/30 bg-accent-cyan/5 px-4 py-1.5 text-sm font-medium text-accent-cyan"
                >
                  <Sparkles size={14} />
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
