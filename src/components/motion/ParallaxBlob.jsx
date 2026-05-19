import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export function ParallaxBlob({ className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, -80])

  return (
    <motion.div ref={ref} style={{ y }} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-sky-300/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-indigo-300/15 blur-3xl" />
    </motion.div>
  )
}
