import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import clsx from 'clsx'

interface ParallaxOrbProps {
  className?: string
  color: string
  speed?: number
}

/** Orb de fundo com blur que se move a uma fração da velocidade do scroll (parallax leve). */
export function ParallaxOrb({ className, color, speed = 0.3 }: ParallaxOrbProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-80 * speed, 80 * speed])

  return (
    <motion.div
      ref={ref}
      aria-hidden
      style={{ y, background: `radial-gradient(circle, ${color}, transparent 70%)` }}
      className={clsx('pointer-events-none absolute rounded-full blur-[110px]', className)}
    />
  )
}
