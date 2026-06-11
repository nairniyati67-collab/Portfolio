import { motion } from 'framer-motion'
import { stats } from '../data/portfolioData'
import AnimatedCounter from './AnimatedCounter'

export default function Stats() {
  return (
    <section className="py-12" aria-label="Statistics">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="glass-card group p-6 text-center transition-shadow hover:shadow-accent-cyan/10"
            >
              <p className="font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals ?? 0}
                />
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{stat.label}</p>
              <div className="mx-auto mt-3 h-0.5 w-0 rounded-full bg-gradient-to-r from-accent-cyan to-accent-blue transition-all duration-300 group-hover:w-12" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
