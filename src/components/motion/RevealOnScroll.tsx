import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface RevealOnScrollProps {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
  once?: boolean
}

export function RevealOnScroll({ children, delay = 0, className, y = 24, once = true }: RevealOnScrollProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
