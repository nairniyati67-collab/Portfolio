import { motion } from 'framer-motion'

export default function SectionHeading({ subtitle, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="mb-12 text-center"
    >
      {subtitle && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent-cyan">
          {subtitle}
        </p>
      )}
      <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
          {description}
        </p>
      )}
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple" />
    </motion.div>
  )
}
