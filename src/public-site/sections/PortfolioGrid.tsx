import { SectionTag } from '@/components/shared/SectionTag'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { usePublishedProjects } from '@/public-site/hooks/usePublishedProjects'

export function PortfolioGrid() {
  const { projects } = usePublishedProjects()

  return (
    <section id="portfolio" className="relative border-y border-border bg-bg2 px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionTag label="Portfólio" />
        <h2 className="mb-5 max-w-xl font-display text-[clamp(1.9rem,2.4vw+1.2rem,3.4rem)] font-extrabold leading-tight">
          Projetos entregues
        </h2>
        <p className="mb-14 max-w-lg text-base leading-relaxed text-text2">
          Cada projeto é único — construído sob medida para o negócio do cliente.
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <RevealOnScroll key={project.id} delay={i * 0.08}>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="group relative block h-72 overflow-hidden rounded-2xl border border-border bg-surface"
              >
                {project.coverImageUrl ? (
                  <img
                    src={project.coverImageUrl}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : project.link ? (
                  <iframe
                    src={project.link}
                    loading="lazy"
                    title={project.title}
                    scrolling="no"
                    tabIndex={-1}
                    className="pointer-events-none h-[150%] w-[150%] origin-top-left scale-[0.67] border-0 transition-transform duration-700"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-4xl">🖥️</div>
                )}

                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-bg/95 via-bg/30 to-transparent p-7 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                  <div>
                    <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-accent">{project.category}</p>
                    <p className="flex items-center gap-2 font-display text-xl font-bold text-white">
                      {project.title}
                      <span className="translate-x-[-6px] text-lg opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                        ↗
                      </span>
                    </p>
                  </div>
                </div>
              </a>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
