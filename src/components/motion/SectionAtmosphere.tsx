import { motion } from 'framer-motion'

interface SectionAtmosphereProps {
  color: string
  side?: 'left' | 'right' | 'center'
}

/**
 * Glow ambiente que aparece suavemente quando a seção entra em foco,
 * dando a sensação de "atmosfera" própria por seção sem alterar a cor do texto.
 */
export function SectionAtmosphere({ color, side = 'center' }: SectionAtmosphereProps) {
  const position =
    side === 'left'
      ? 'left-[-10%] top-1/3'
      : side === 'right'
        ? 'right-[-10%] top-1/3'
        : 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'

  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute ${position} h-[560px] w-[560px] rounded-full blur-[130px]`}
      style={{ background: `radial-gradient(circle, ${color}, transparent 70%)` }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, margin: '-30% 0px -30% 0px' }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
    />
  )
}
