import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Button } from '@/components/shared/Button'
import { ParallaxOrb } from '@/components/motion/ParallaxOrb'
import { useHeroContent } from '@/public-site/hooks/useSiteContent'

export function Hero() {
  const hero = useHeroContent()

  const stats = [
    { value: hero.stat1Value, label: hero.stat1Label },
    { value: hero.stat2Value, label: hero.stat2Label },
    { value: hero.stat3Value, label: hero.stat3Label },
  ]

  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32 sm:px-10 lg:px-20 lg:pb-24 lg:pt-36">
      <ParallaxOrb color="rgba(0,212,255,0.14)" className="animate-orb-float -right-40 -top-52 h-[440px] w-[440px] sm:h-[600px] sm:w-[600px]" speed={0.25} />
      <ParallaxOrb color="rgba(124,58,237,0.16)" className="animate-orb-float bottom-[-80px] left-[10%] h-[300px] w-[300px] sm:h-[420px] sm:w-[420px]" speed={0.4} />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-4 py-2 text-[13px] text-accent"
          >
            <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
            {hero.badgeText}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-7 font-display text-[clamp(2.4rem,4vw+1.4rem,5.5rem)] font-extrabold leading-[1.04] tracking-tight"
          >
            <span className="block text-text">{hero.titleLine1}</span>
            <span className="text-gradient block">{hero.titleAccent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-10 max-w-xl text-base leading-relaxed text-text2 sm:text-lg"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link to="/#servicos">
              <Button variant="primary">✦ Solicitar orçamento</Button>
            </Link>
            <Link to="/#portfolio">
              <Button variant="secondary">Ver projetos →</Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-14 flex flex-wrap gap-8 lg:hidden"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <span className="block font-display text-3xl font-extrabold text-text">{stat.value}</span>
                <span className="text-xs tracking-wide text-text3">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="hidden flex-col items-end gap-8 lg:flex"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-right">
              <span className="block font-display text-4xl font-extrabold text-text">{stat.value}</span>
              <span className="text-xs tracking-wide text-text3">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:block"
        aria-hidden
      >
        <div className="h-14 w-px animate-pulse bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  )
}
