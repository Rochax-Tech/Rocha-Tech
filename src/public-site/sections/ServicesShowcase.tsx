import { useState } from 'react'
import { Link } from 'react-router-dom'
import clsx from 'clsx'
import { SectionTag } from '@/components/shared/SectionTag'
import { Button } from '@/components/shared/Button'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { usePublishedServices } from '@/public-site/hooks/usePublishedServices'
import { RequestServiceModal } from '@/public-site/components/RequestServiceModal'
import type { Service } from '@/types/service'

function ServiceVisual({ service, reversed }: { service: Service; reversed: boolean }) {
  return (
    <div
      className={clsx(
        'relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border2 bg-surface',
        reversed ? 'lg:order-2' : 'lg:order-1',
      )}
    >
      {service.coverImageUrl ? (
        <img src={service.coverImageUrl} alt={service.name} className="h-full w-full object-cover" loading="lazy" />
      ) : (
        <div className="bg-grid flex h-full w-full items-center justify-center bg-gradient-to-br from-surface via-bg2 to-surface2">
          <span className="text-[88px] drop-shadow-[0_0_40px_rgba(0,212,255,0.25)]">{service.icon}</span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent" />
    </div>
  )
}

export function ServicesShowcase() {
  const { services, loading } = usePublishedServices()
  const [activeService, setActiveService] = useState<Service | null>(null)

  return (
    <section id="servicos" className="relative px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
      <div className="mx-auto mb-16 max-w-7xl lg:mb-24">
        <SectionTag label="Serviços" />
        <h2 className="mb-5 max-w-2xl font-display text-[clamp(1.9rem,2.4vw+1.2rem,3.4rem)] font-extrabold leading-tight">
          Quatro frentes, uma só visão.
        </h2>
        <p className="max-w-lg text-base leading-relaxed text-text2">
          Cada serviço tem identidade própria — conheça o que posso construir para o seu negócio.
        </p>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-20 lg:gap-28">
        {loading && services.length === 0 && <p className="text-text2">Carregando serviços…</p>}
        {services.map((service, i) => (
          <RevealOnScroll key={service.id} y={32}>
            <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <ServiceVisual service={service} reversed={i % 2 === 1} />

              <div className={clsx(i % 2 === 1 ? 'lg:order-1' : 'lg:order-2')}>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-2xl">
                  {service.icon}
                </div>
                <h3 className="mb-4 font-display text-2xl font-bold text-text sm:text-3xl">{service.name}</h3>
                <p className="mb-6 text-[15px] leading-relaxed text-text2">{service.shortDescription}</p>

                {service.features.length > 0 && (
                  <ul className="mb-7 flex flex-col gap-3">
                    {service.features.slice(0, 3).map((feature) => (
                      <li key={feature.title} className="flex items-start gap-3 text-sm text-text2">
                        <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-green/30 bg-green/10 text-[10px] text-green">
                          ✓
                        </span>
                        <span>
                          <strong className="font-semibold text-text">{feature.title}.</strong> {feature.description}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {service.applications.length > 0 && (
                  <div className="mb-8 flex flex-wrap gap-2">
                    {service.applications.slice(0, 4).map((app) => (
                      <span key={app} className="rounded-full border border-border2 px-3 py-1 text-xs text-text2">
                        {app}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-4">
                  <Button variant="primary" onClick={() => setActiveService(service)}>
                    ✦ {service.ctaLabel || 'Solicitar orçamento'}
                  </Button>
                  <Link to={`/servicos/${service.slug}`}>
                    <Button variant="secondary">Saiba mais →</Button>
                  </Link>
                </div>
              </div>
            </article>
          </RevealOnScroll>
        ))}
      </div>

      <RequestServiceModal
        service={activeService}
        isOpen={activeService !== null}
        onClose={() => setActiveService(null)}
      />
    </section>
  )
}
