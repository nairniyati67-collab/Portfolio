import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useRef } from 'react'

export default function AnimatedCounter({ value, suffix = '', decimals = 0, duration = 2 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { duration: duration * 1000, bounce: 0 })

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [isInView, motionValue, value])

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent =
          decimals > 0
            ? `${latest.toFixed(decimals)}${suffix}`
            : `${Math.floor(latest)}${suffix}`
      }
    })
    return unsubscribe
  }, [springValue, suffix, decimals])

  return (
    <span ref={ref} className="tabular-nums">
      0{suffix}
    </span>
  )
}
