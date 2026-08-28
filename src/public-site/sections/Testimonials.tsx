import { SectionTag } from '@/components/shared/SectionTag'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { useActiveTestimonials } from '@/public-site/hooks/useActiveTestimonials'

export function Testimonials() {
  const { testimonials } = useActiveTestimonials()

  if (testimonials.length === 0) return null

  return (
    <section id="depoimentos" className="relative px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionTag label="Depoimentos" />
        <h2 className="mb-14 max-w-xl font-display text-[clamp(1.9rem,2.4vw+1.2rem,3.4rem)] font-extrabold leading-tight">
          O que dizem os clientes
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <RevealOnScroll key={t.id} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-8 transition-colors hover:border-border2">
                <div className="mb-4 text-sm tracking-widest text-amber">{'★'.repeat(t.rating)}{'☆'.repeat(Math.max(0, 5 - t.rating))}</div>
                <p className="mb-6 flex-1 text-[15px] italic leading-relaxed text-text2">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  {t.avatarUrl ? (
                    <img src={t.avatarUrl} alt={t.authorName} className="h-10 w-10 rounded-full object-cover" />
                  ) : (
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent2 text-sm font-bold text-black">
                      {t.authorName.charAt(0)}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-text">{t.authorName}</p>
                    <p className="text-xs text-text3">{t.authorRole}</p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
