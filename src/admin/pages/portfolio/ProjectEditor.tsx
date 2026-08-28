import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/shared/Button'
import { Loader } from '@/components/shared/Loader'
import { FormField, inputClass, textareaClass } from '@/admin/components/FormField'
import { ImageUploader } from '@/admin/components/ImageUploader'
import { GalleryUploader, type GalleryItem } from '@/admin/components/GalleryUploader'
import { useFirestoreDoc } from '@/admin/hooks/useFirestoreDoc'
import { useFirestoreCollection } from '@/admin/hooks/useFirestoreCollection'
import { createDoc, updateDoc } from '@/firebase/firestore'
import { slugify } from '@/lib/slugify'
import type { PortfolioProject } from '@/types/portfolioProject'
import type { Service } from '@/types/service'

interface FormValues {
  title: string
  slug: string
  description: string
  category: string
  link: string
  client: string
  projectDate: string
  relatedServiceId: string
  isFeatured: boolean
  isPublished: boolean
}

export function ProjectEditor() {
  const { id } = useParams<{ id: string }>()
  const isNew = !id || id === 'novo'
  const navigate = useNavigate()

  const { item: existing, loading } = useFirestoreDoc<PortfolioProject>('portfolioProjects', isNew ? undefined : id)
  const { items: allProjects } = useFirestoreCollection<PortfolioProject>('portfolioProjects')
  const { items: services } = useFirestoreCollection<Service>('services')

  const [coverImageUrl, setCoverImageUrl] = useState('')
  const [gallery, setGallery] = useState<GalleryItem[]>([])
  const [technologies, setTechnologies] = useState<string[]>([])
  const [techDraft, setTechDraft] = useState('')
  const [saving, setSaving] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      title: '',
      slug: '',
      description: '',
      category: 'Site completo',
      link: '',
      client: '',
      projectDate: new Date().toISOString().slice(0, 10),
      relatedServiceId: '',
      isFeatured: false,
      isPublished: true,
    },
  })

  useEffect(() => {
    if (existing) {
      reset({
        title: existing.title,
        slug: existing.slug,
        description: existing.description,
        category: existing.category,
        link: existing.link,
        client: existing.client,
        projectDate: new Date(existing.projectDate).toISOString().slice(0, 10),
        relatedServiceId: existing.relatedServiceId,
        isFeatured: existing.isFeatured,
        isPublished: existing.isPublished,
      })
      setCoverImageUrl(existing.coverImageUrl)
      setGallery(existing.gallery)
      setTechnologies(existing.technologies)
    }
  }, [existing, reset])

  if (!isNew && loading) return <Loader label="Carregando projeto…" />

  const addTech = () => {
    const trimmed = techDraft.trim()
    if (trimmed && !technologies.includes(trimmed)) setTechnologies((prev) => [...prev, trimmed])
    setTechDraft('')
  }

  const onSubmit = async (values: FormValues) => {
    setSaving(true)
    const slug = slugify(values.title)
    const payload = {
      title: values.title,
      slug,
      description: values.description,
      coverImageUrl,
      gallery,
      category: values.category,
      technologies,
      link: values.link,
      client: values.client,
      projectDate: new Date(values.projectDate).getTime(),
      relatedServiceId: values.relatedServiceId,
      isFeatured: values.isFeatured,
      isPublished: values.isPublished,
      order: existing?.order ?? allProjects.length,
    }

    if (isNew) {
      await createDoc('portfolioProjects', payload)
    } else if (id) {
      await updateDoc('portfolioProjects', id, payload)
    }
    setSaving(false)
    navigate('/admin/portfolio')
  }

  return (
    <div className="mx-auto max-w-3xl">
      <button type="button" onClick={() => navigate('/admin/portfolio')} className="mb-6 text-sm text-text2 hover:text-accent">
        ← Voltar
      </button>
      <h1 className="mb-8 font-display text-2xl font-bold text-text">{isNew ? 'Novo projeto' : 'Editar projeto'}</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <FormField label="Título do projeto" htmlFor="title" error={errors.title?.message}>
          <input id="title" className={inputClass} {...register('title', { required: 'Obrigatório' })} />
        </FormField>

        <FormField label="Descrição" htmlFor="description">
          <textarea id="description" rows={3} className={textareaClass} {...register('description')} />
        </FormField>

        <ImageUploader label="Imagem de capa" value={coverImageUrl} onChange={setCoverImageUrl} folder="rocha-tech/portfolio" />
        <GalleryUploader label="Galeria" items={gallery} onChange={setGallery} folder="rocha-tech/portfolio" />

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Categoria" htmlFor="category">
            <input id="category" className={inputClass} {...register('category')} />
          </FormField>
          <FormField label="Cliente" htmlFor="client" hint="Opcional">
            <input id="client" className={inputClass} {...register('client')} />
          </FormField>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Link do projeto" htmlFor="link">
            <input id="link" placeholder="https://…" className={inputClass} {...register('link')} />
          </FormField>
          <FormField label="Data do projeto" htmlFor="projectDate">
            <input id="projectDate" type="date" className={inputClass} {...register('projectDate')} />
          </FormField>
        </div>

        <FormField label="Serviço relacionado" htmlFor="relatedServiceId">
          <select id="relatedServiceId" className={inputClass} {...register('relatedServiceId')}>
            <option value="">— Nenhum —</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </FormField>

        <div>
          <p className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-text2">Tecnologias</p>
          <div className="mb-2 flex flex-wrap gap-2">
            {technologies.map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-border2 bg-surface px-3 py-1 text-xs text-text2">
                {t}
                <button type="button" onClick={() => setTechnologies((prev) => prev.filter((x) => x !== t))} className="text-text3 hover:text-red">
                  ✕
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={techDraft}
              onChange={(e) => setTechDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  addTech()
                }
              }}
              placeholder="Digite e pressione Enter"
              className={inputClass}
            />
            <button type="button" onClick={addTech} className="flex-shrink-0 rounded-lg border border-border2 px-4 text-sm text-text2 hover:border-accent hover:text-accent">
              +
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2.5 text-sm text-text2">
            <input type="checkbox" className="h-4 w-4 accent-accent" {...register('isFeatured')} />
            Destacar na home
          </label>
          <label className="flex items-center gap-2.5 text-sm text-text2">
            <input type="checkbox" className="h-4 w-4 accent-accent" {...register('isPublished')} />
            Publicado (visível no site)
          </label>
        </div>

        <div className="flex justify-end gap-3 border-t border-border pt-6">
          <Button variant="ghost" type="button" onClick={() => navigate('/admin/portfolio')}>
            Cancelar
          </Button>
          <Button variant="primary" type="submit" disabled={saving}>
            {saving ? 'Salvando…' : 'Salvar projeto'}
          </Button>
        </div>
      </form>
    </div>
  )
}
