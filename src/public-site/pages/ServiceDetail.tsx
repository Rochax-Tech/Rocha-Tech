import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Button } from '@/components/shared/Button'
import { SectionTag } from '@/components/shared/SectionTag'
import { RevealOnScroll } from '@/components/motion/RevealOnScroll'
import { Loader } from '@/components/shared/Loader'
import { useServiceBySlug } from '@/public-site/hooks/usePublishedServices'
import { usePublishedProjects } from '@/public-site/hooks/usePublishedProjects'
import { RequestServiceModal } from '@/public-site/components/RequestServiceModal'

export function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { service, loading } = useServiceBySlug(slug)
  const { projects } = usePublishedProjects()
  const [modalOpen, setModalOpen] = useState(false)

  if (loading && !service) return <Loader label="Carregando serviço…" />
  if (!service) return <Navigate to="/#servicos" replace />

  const relatedProjects = projects.filter((p) => p.relatedServiceId === service.id)

  return (
    <div className="px-6 pb-24 pt-32 sm:px-10 lg:px-20 lg:pt-40">
      <div className="mx-auto max-w-4xl">
        <Link to="/#servicos" className="mb-8 inline-flex items-center gap-2 text-sm text-text2 transition-colors hover:text-accent">
          ← Voltar para serviços
        </Link>

        <RevealOnScroll>
          <SectionTag label="Serviço" />
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-3xl">
              {service.icon}
            </div>
            <h1 className="font-display text-[clamp(1.8rem,3vw+1rem,3.2rem)] font-extrabold leading-tight text-text">
              {service.name}
            </h1>
          </div>
          <p className="mb-10 max-w-2xl text-base leading-relaxed text-text2 sm:text-lg">{service.description}</p>
          <Button variant="primary" onClick={() => setModalOpen(true)}>
            ✦ {service.ctaLabel || 'Solicitar orçamento'}
          </Button>
        </RevealOnScroll>

        {service.bannerImageUrl && (
          <RevealOnScroll className="mt-14">
            <img src={service.bannerImageUrl} alt={service.name} className="w-full rounded-3xl border border-border2 object-cover" />
          </RevealOnScroll>
        )}

        {service.features.length > 0 && (
          <RevealOnScroll className="mt-16">
            <h2 className="mb-6 font-display text-xl font-bold text-text">Características</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {service.features.map((f) => (
                <div key={f.title} className="rounded-2xl border border-border2 bg-surface p-6">
                  <h3 className="mb-2 text-sm font-semibold text-text">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-text2">{f.description}</p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        )}

        {service.applications.length > 0 && (
          <RevealOnScroll className="mt-14">
            <h2 className="mb-5 font-display text-xl font-bold text-text">Aplicações</h2>
            <div className="flex flex-wrap gap-2.5">
              {service.applications.map((app) => (
                <span key={app} className="rounded-full border border-border2 bg-surface px-4 py-2 text-sm text-text2">
                  {app}
                </span>
              ))}
            </div>
          </RevealOnScroll>
        )}

        {service.gallery.length > 0 && (
          <RevealOnScroll className="mt-14">
            <h2 className="mb-5 font-display text-xl font-bold text-text">Exemplos</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {[...service.gallery]
                .sort((a, b) => a.order - b.order)
                .map((item) => (
                  <img key={item.url} src={item.url} alt={item.alt} className="w-full rounded-2xl border border-border2 object-cover" loading="lazy" />
                ))}
            </div>
          </RevealOnScroll>
        )}

        {relatedProjects.length > 0 && (
          <RevealOnScroll className="mt-14">
            <h2 className="mb-5 font-display text-xl font-bold text-text">Projetos relacionados</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {relatedProjects.map((p) => (
                <a
                  key={p.id}
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-border2 bg-surface p-6 transition-colors hover:border-accent"
                >
                  <p className="mb-1 font-semibold text-text">{p.title}</p>
                  <p className="text-sm text-text2">{p.description}</p>
                </a>
              ))}
            </div>
          </RevealOnScroll>
        )}

        <RevealOnScroll className="mt-16 rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/10 to-accent2/10 p-10 text-center">
          <h2 className="mb-3 font-display text-2xl font-bold text-text">Vamos conversar sobre o seu projeto?</h2>
          <p className="mb-7 text-sm text-text2">Me conta o que você precisa e retorno com um orçamento personalizado.</p>
          <Button variant="primary" onClick={() => setModalOpen(true)}>
            ✦ {service.ctaLabel || 'Solicitar orçamento'}
          </Button>
        </RevealOnScroll>
      </div>

      <RequestServiceModal service={modalOpen ? service : null} isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  )
}
