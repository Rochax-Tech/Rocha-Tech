import { motion } from 'framer-motion'
import { SectionTag } from '@/components/shared/SectionTag'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { SectionAtmosphere } from '@/components/motion/SectionAtmosphere'

const STEPS = [
  {
    title: 'Você me conta o projeto',
    description: 'Me fala o que você precisa — tipo de projeto, referências, prazo e objetivos. Sem burocracia.',
  },
  {
    title: 'Orçamento personalizado',
    description: 'Analiso o escopo e envio um orçamento justo com prazo de entrega definido. Tudo combinado antes de começar.',
  },
  {
    title: 'Desenvolvimento com IA',
    description: 'Uso tecnologia de ponta para criar sua solução — rápida, moderna e sem custo de agência tradicional.',
  },
  {
    title: 'Entrega + suporte',
    description: 'Você recebe o resultado pronto para usar, com ajustes inclusos até sua total satisfação.',
  },
]

const CARDS = [
  { icon: '💬', title: 'Briefing recebido', sub: 'Projeto definido, referências alinhadas' },
  { icon: '⚡', title: 'Em desenvolvimento', sub: '80% concluído' },
  { icon: '🚀', title: 'Entregue!', sub: 'Resultado no ar' },
]

export function HowItWorks() {
  return (
    <section id="processo" className="relative overflow-hidden border-y border-border bg-bg2 px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
      <SectionAtmosphere color="rgba(124,58,237,0.1)" side="left" />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionTag label="Processo" />
          <h2 className="mb-5 font-display text-[clamp(1.9rem,2.4vw+1.2rem,3.4rem)] font-extrabold leading-tight">Como funciona</h2>
          <p className="max-w-md text-base leading-relaxed text-text2">Simples, rápido e transparente. Do primeiro contato até a entrega final.</p>

          <div className="mt-10 flex flex-col">
            {STEPS.map((step, i) => (
              <RevealOnScroll key={step.title} delay={i * 0.08}>
                <div className="group flex gap-6 border-b border-border py-7 last:border-none">
                  <span className="min-w-[52px] font-display text-4xl font-extrabold leading-none text-border2 transition-colors duration-300 group-hover:text-accent sm:text-5xl">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="mb-1.5 text-lg font-semibold text-text">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-text2">{step.description}</p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        <div className="relative hidden min-h-[420px] lg:block">
          {CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`animate-orb-float absolute w-[240px] rounded-2xl border border-border2 bg-surface p-7 shadow-xl ${
                i === 0 ? 'left-0 top-0' : i === 1 ? 'right-0 top-[38%] w-[210px]' : 'bottom-0 left-14 w-[200px]'
              }`}
              style={{ animationDelay: `${i * 2.4}s` }}
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-border2 bg-surface2 text-xl">
                {card.icon}
              </div>
              <p className="mb-1 text-sm font-semibold text-text">{card.title}</p>
              <p className="text-xs text-text2">{card.sub}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:hidden">
          {CARDS.map((card) => (
            <div key={card.title} className="rounded-2xl border border-border2 bg-surface p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-border2 bg-surface2 text-lg">
                {card.icon}
              </div>
              <p className="mb-1 text-sm font-semibold text-text">{card.title}</p>
              <p className="text-xs text-text2">{card.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
