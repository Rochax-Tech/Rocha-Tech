import { SectionTag } from '@/components/shared/SectionTag'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { useAboutContent } from '@/public-site/hooks/useSiteContent'

export function About() {
  const about = useAboutContent()

  return (
    <section id="sobre" className="relative px-6 py-20 sm:px-10 lg:px-20 lg:py-24">
      <RevealOnScroll className="mx-auto max-w-3xl text-center">
        <SectionTag label={about.tag} centered />
        <h2 className="mx-auto mb-8 max-w-2xl font-display text-[clamp(1.6rem,2vw+1.1rem,2.6rem)] font-bold leading-snug text-text">
          {about.title}
        </h2>
        <div className="flex flex-col gap-4">
          {about.paragraphs.map((p) => (
            <p key={p} className="text-[15px] leading-relaxed text-text2 sm:text-base">
              {p}
            </p>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  )
}
