import { Hero } from '@/public-site/sections/Hero'
import { About } from '@/public-site/sections/About'
import { HowItWorks } from '@/public-site/sections/HowItWorks'
import { ServicesShowcase } from '@/public-site/sections/ServicesShowcase'
import { PortfolioGrid } from '@/public-site/sections/PortfolioGrid'
import { Testimonials } from '@/public-site/sections/Testimonials'
import { FinalCTA } from '@/public-site/sections/FinalCTA'

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <HowItWorks />
      <ServicesShowcase />
      <PortfolioGrid />
      <Testimonials />
      <FinalCTA />
    </>
  )
}
