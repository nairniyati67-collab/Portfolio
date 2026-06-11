import { motion } from 'framer-motion'
import { useMemo } from 'react'

export default function ParticleBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 1,
        duration: Math.random() * 20 + 15,
        delay: Math.random() * 5,
      })),
    [],
  )

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-navy-950 dark:via-navy-900 dark:to-navy-800" />

      <div className="absolute -left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-accent-cyan/10 blur-[120px] dark:bg-accent-cyan/20" />
      <div className="absolute -right-1/4 bottom-0 h-[600px] w-[600px] rounded-full bg-accent-purple/10 blur-[120px] dark:bg-accent-purple/20" />
      <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-blue/5 blur-[100px] dark:bg-accent-blue/15" />

      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-accent-cyan/30 dark:bg-accent-cyan/40"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
