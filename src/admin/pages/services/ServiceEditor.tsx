import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useFieldArray, useForm } from 'react-hook-form'
import { Button } from '@/components/shared/Button'
import { Loader } from '@/components/shared/Loader'
import { FormField, inputClass, textareaClass } from '@/admin/components/FormField'
import { ImageUploader } from '@/admin/components/ImageUploader'
import { GalleryUploader, type GalleryItem } from '@/admin/components/GalleryUploader'
import { useFirestoreDoc } from '@/admin/hooks/useFirestoreDoc'
import { useFirestoreCollection } from '@/admin/hooks/useFirestoreCollection'
import { createDoc, updateDoc } from '@/firebase/firestore'
import { slugify } from '@/lib/slugify'
import type { Service, ServiceFeature } from '@/types/service'
import type { PortfolioProject } from '@/types/portfolioProject'

interface FormValues {
  slug: string
  name: string
  icon: string
  shortDescription: string
  description: string
  ctaLabel: string
  isPublished: boolean
  features: ServiceFeature[]
}

function TagListInput({ label, values, onChange }: { label: string; values: string[]; onChange: (v: string[]) => void }) {
  const [draft, setDraft] = useState('')

  const add = () => {
    const trimmed = draft.trim()
    if (trimmed && !values.includes(trimmed)) onChange([...values, trimmed])
    setDraft('')
  }

  return (
    <div>
      <p className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-text2">{label}</p>
      <div className="mb-2 flex flex-wrap gap-2">
        {values.map((v) => (
          <span key={v} className="inline-flex items-center gap-1.5 rounded-full border border-border2 bg-surface px-3 py-1 text-xs text-text2">
            {v}
            <button type="button" onClick={() => onChange(values.filter((x) => x !== v))} className="text-text3 hover:text-red">
              ✕
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              add()
            }
          }}
          placeholder="Digite e pressione Enter"
          className={inputClass}
        />
        <button type="button" onClick={add} className="flex-shrink-0 rounded-lg border border-border2 px-4 text-sm text-text2 hover:border-accent hover:text-accent">
          +
        </button>
      </div>
    </div>
  )
}

export function ServiceEditor() {
  const { id } = useParams<{ id: string }>()
  const isNew = !id || id === 'novo'
  const navigate = useNavigate()

  const { item: existing, loading } = useFirestoreDoc<Service>('services', isNew ? undefined : id)
  const { items: allServices } = useFirestoreCollection<Service>('services')
  const { items: allProjects } = useFirestoreCollection<PortfolioProject>('portfolioProjects')

  const [coverImageUrl, setCoverImageUrl] = useState('')
  const [bannerImageUrl, setBannerImageUrl] = useState('')
  const [gallery, setGallery] = useState<GalleryItem[]>([])
  const [applications, setApplications] = useState<string[]>([])
  const [technologies, setTechnologies] = useState<string[]>([])
  const [relatedProjectIds, setRelatedProjectIds] = useState<string[]>([])
  const [saving, setSaving] = useState(false)
  const [slugLocked, setSlugLocked] = useState(!isNew)

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      slug: '',
      name: '',
      icon: '✦',
      shortDescription: '',
      description: '',
      ctaLabel: 'Solicitar orçamento',
      isPublished: true,
      features: [],
    },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'features' })
  const nameValue = watch('name')

  useEffect(() => {
    if (!slugLocked) setValue('slug', slugify(nameValue || ''))
  }, [nameValue, slugLocked, setValue])

  useEffect(() => {
    if (existing) {
      reset({
        slug: existing.slug,
        name: existing.name,
        icon: existing.icon,
        shortDescription: existing.shortDescription,
        description: existing.description,
        ctaLabel: existing.ctaLabel,
        isPublished: existing.isPublished,
        features: existing.features,
      })
      setCoverImageUrl(existing.coverImageUrl)
      setBannerImageUrl(existing.bannerImageUrl)
      setGallery(existing.gallery)
      setApplications(existing.applications)
      setTechnologies(existing.technologies)
      setRelatedProjectIds(existing.relatedProjectIds)
    }
  }, [existing, reset])

  if (!isNew && loading) return <Loader label="Carregando serviço…" />

  const onSubmit = async (values: FormValues) => {
    setSaving(true)
    const payload = {
      slug: values.slug,
      name: values.name,
      icon: values.icon,
      shortDescription: values.shortDescription,
      description: values.description,
      ctaLabel: values.ctaLabel,
      isPublished: values.isPublished,
      features: values.features,
      coverImageUrl,
      bannerImageUrl,
      gallery,
      applications,
      technologies,
      relatedProjectIds,
      order: existing?.order ?? allServices.length,
    }

    if (isNew) {
      await createDoc('services', payload, values.slug)
    } else if (id) {
      await updateDoc('services', id, payload)
    }
    setSaving(false)
    navigate('/admin/servicos')
  }

  return (
    <div className="mx-auto max-w-3xl">
      <button type="button" onClick={() => navigate('/admin/servicos')} className="mb-6 text-sm text-text2 hover:text-accent">
        ← Voltar
      </button>
      <h1 className="mb-8 font-display text-2xl font-bold text-text">{isNew ? 'Novo serviço' : 'Editar serviço'}</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <div className="grid gap-5 sm:grid-cols-[1fr_100px]">
          <FormField label="Nome do serviço" htmlFor="name" error={errors.name?.message}>
            <input id="name" className={inputClass} {...register('name', { required: 'Obrigatório' })} />
          </FormField>
          <FormField label="Ícone (emoji)" htmlFor="icon">
            <input id="icon" className={inputClass} {...register('icon')} />
          </FormField>
        </div>

        <FormField label="Slug (URL)" htmlFor="slug" hint={slugLocked ? 'Gerado a partir do nome. Clique para editar manualmente.' : 'Editando manualmente.'}>
          <div className="flex gap-2">
            <input
              id="slug"
              className={inputClass}
              disabled={slugLocked}
              {...register('slug', { required: 'Obrigatório' })}
            />
            <button type="button" onClick={() => setSlugLocked((v) => !v)} className="flex-shrink-0 rounded-lg border border-border2 px-3 text-xs text-text2 hover:text-accent">
              {slugLocked ? '🔒' : '🔓'}
            </button>
          </div>
        </FormField>

        <FormField label="Descrição curta (cards)" htmlFor="shortDescription" error={errors.shortDescription?.message}>
          <textarea id="shortDescription" rows={2} className={textareaClass} {...register('shortDescription', { required: 'Obrigatório' })} />
        </FormField>

        <FormField label="Descrição completa (página do serviço)" htmlFor="description">
          <textarea id="description" rows={4} className={textareaClass} {...register('description')} />
        </FormField>

        <div className="grid gap-5 sm:grid-cols-2">
          <ImageUploader label="Imagem de capa" value={coverImageUrl} onChange={setCoverImageUrl} folder="rocha-tech/services" />
          <ImageUploader label="Banner (página do serviço)" value={bannerImageUrl} onChange={setBannerImageUrl} folder="rocha-tech/services" />
        </div>

        <GalleryUploader label="Galeria de exemplos" items={gallery} onChange={setGallery} folder="rocha-tech/services" />

        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-wide text-text2">Características</p>
            <button type="button" onClick={() => append({ title: '', description: '' })} className="text-xs font-semibold text-accent hover:underline">
              + Adicionar
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {fields.map((field, i) => (
              <div key={field.id} className="grid gap-2 rounded-lg border border-border2 bg-bg2 p-3 sm:grid-cols-[1fr_2fr_auto]">
                <input placeholder="Título" className={inputClass} {...register(`features.${i}.title` as const)} />
                <input placeholder="Descrição" className={inputClass} {...register(`features.${i}.description` as const)} />
                <button type="button" onClick={() => remove(i)} className="text-xs text-text3 hover:text-red">
                  Remover
                </button>
              </div>
            ))}
            {fields.length === 0 && <p className="text-xs text-text3">Nenhuma característica adicionada.</p>}
          </div>
        </div>

        <TagListInput label="Aplicações" values={applications} onChange={setApplications} />
        <TagListInput label="Tecnologias" values={technologies} onChange={setTechnologies} />

        {allProjects.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-text2">Projetos relacionados</p>
            <div className="flex flex-wrap gap-2">
              {allProjects.map((p) => {
                const active = relatedProjectIds.includes(p.id)
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() =>
                      setRelatedProjectIds((prev) => (active ? prev.filter((x) => x !== p.id) : [...prev, p.id]))
                    }
                    className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                      active ? 'border-accent bg-accent/10 text-accent' : 'border-border2 text-text2 hover:border-accent/40'
                    }`}
                  >
                    {p.title}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Texto do botão de ação" htmlFor="ctaLabel">
            <input id="ctaLabel" className={inputClass} {...register('ctaLabel')} />
          </FormField>
          <label className="flex items-center gap-2.5 self-end pb-2.5 text-sm text-text2">
            <input type="checkbox" className="h-4 w-4 accent-accent" {...register('isPublished')} />
            Publicado (visível no site)
          </label>
        </div>

        <div className="flex justify-end gap-3 border-t border-border pt-6">
          <Button variant="ghost" type="button" onClick={() => navigate('/admin/servicos')}>
            Cancelar
          </Button>
          <Button variant="primary" type="submit" disabled={saving}>
            {saving ? 'Salvando…' : 'Salvar serviço'}
          </Button>
        </div>
      </form>
    </div>
  )
}
