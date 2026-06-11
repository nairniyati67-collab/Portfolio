import { motion } from 'framer-motion'
import { personalInfo } from '../data/portfolioData'

export default function LoadingScreen({ onComplete }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy-950"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, delay: 1.8 }}
      onAnimationComplete={() => onComplete?.()}
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative mb-8"
      >
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-accent-cyan via-accent-blue to-accent-purple p-[2px]">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-navy-950 font-display text-3xl font-bold text-white">
            NN
          </div>
        </div>
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-accent-cyan/50"
          animate={{ scale: [1, 1.3, 1], opacity: [0.8, 0, 0.8] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="font-display text-2xl font-bold text-white sm:text-3xl"
      >
        {personalInfo.name}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="mt-2 text-accent-cyan"
      >
        {personalInfo.title}
      </motion.p>

      <motion.div
        className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-navy-800"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.2, delay: 1, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.div>
  )
}
