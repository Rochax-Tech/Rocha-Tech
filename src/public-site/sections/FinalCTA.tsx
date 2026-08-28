import { Link } from 'react-router-dom'
import { SectionTag } from '@/components/shared/SectionTag'
import { Button } from '@/components/shared/Button'
import { ParallaxOrb } from '@/components/motion/ParallaxOrb'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { useContactContent } from '@/public-site/hooks/useSiteContent'

export function FinalCTA() {
  const contact = useContactContent()

  return (
    <section id="contato" className="relative overflow-hidden border-t border-border bg-bg2 px-6 py-24 text-center sm:px-10 lg:py-32">
      <ParallaxOrb color="rgba(0,212,255,0.08)" className="left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2" />
      <RevealOnScroll className="relative z-10 mx-auto max-w-2xl">
        <SectionTag label="Contato" centered />
        <h2 className="mx-auto mb-5 font-display text-[clamp(2rem,3vw+1.2rem,4.4rem)] font-extrabold leading-[1.08]">
          Pronto para elevar
          <br />
          seu negócio?
        </h2>
        <p className="mx-auto mb-10 max-w-md text-base leading-relaxed text-text2 sm:text-lg">
          Me chama e em minutos você já tem um orçamento personalizado. Simples assim.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a href={contact.instagramUrl || 'https://www.instagram.com/'} target="_blank" rel="noreferrer">
            <Button variant="primary" className="px-10 py-[18px] text-base">
              ✦ Chamar no Instagram
            </Button>
          </a>
          <Link to="/#servicos">
            <Button variant="secondary">Ver serviços →</Button>
          </Link>
        </div>
      </RevealOnScroll>
    </section>
  )
}
