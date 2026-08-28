import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/shared/Button'
import { Loader } from '@/components/shared/Loader'
import { FormField, inputClass, textareaClass } from '@/admin/components/FormField'
import { ImageUploader } from '@/admin/components/ImageUploader'
import { useFirestoreDoc } from '@/admin/hooks/useFirestoreDoc'
import { useFirestoreCollection } from '@/admin/hooks/useFirestoreCollection'
import { createDoc, updateDoc } from '@/firebase/firestore'
import type { Testimonial } from '@/types/testimonial'
import type { Service } from '@/types/service'

interface FormValues {
  authorName: string
  authorRole: string
  text: string
  rating: number
  relatedServiceId: string
  isActive: boolean
}

export function TestimonialEditor() {
  const { id } = useParams<{ id: string }>()
  const isNew = !id || id === 'novo'
  const navigate = useNavigate()

  const { item: existing, loading } = useFirestoreDoc<Testimonial>('testimonials', isNew ? undefined : id)
  const { items: allTestimonials } = useFirestoreCollection<Testimonial>('testimonials')
  const { items: services } = useFirestoreCollection<Service>('services')

  const [avatarUrl, setAvatarUrl] = useState('')
  const [saving, setSaving] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { authorName: '', authorRole: '', text: '', rating: 5, relatedServiceId: '', isActive: true },
  })

  useEffect(() => {
    if (existing) {
      reset({
        authorName: existing.authorName,
        authorRole: existing.authorRole,
        text: existing.text,
        rating: existing.rating,
        relatedServiceId: existing.relatedServiceId,
        isActive: existing.isActive,
      })
      setAvatarUrl(existing.avatarUrl)
    }
  }, [existing, reset])

  if (!isNew && loading) return <Loader label="Carregando depoimento…" />

  const onSubmit = async (values: FormValues) => {
    setSaving(true)
    const payload = {
      authorName: values.authorName,
      authorRole: values.authorRole,
      text: values.text,
      rating: Number(values.rating),
      relatedServiceId: values.relatedServiceId,
      isActive: values.isActive,
      avatarUrl,
      order: existing?.order ?? allTestimonials.length,
    }

    if (isNew) {
      await createDoc('testimonials', payload)
    } else if (id) {
      await updateDoc('testimonials', id, payload)
    }
    setSaving(false)
    navigate('/admin/depoimentos')
  }

  return (
    <div className="mx-auto max-w-2xl">
      <button type="button" onClick={() => navigate('/admin/depoimentos')} className="mb-6 text-sm text-text2 hover:text-accent">
        ← Voltar
      </button>
      <h1 className="mb-8 font-display text-2xl font-bold text-text">{isNew ? 'Novo depoimento' : 'Editar depoimento'}</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Nome" htmlFor="authorName" error={errors.authorName?.message}>
            <input id="authorName" className={inputClass} {...register('authorName', { required: 'Obrigatório' })} />
          </FormField>
          <FormField label="Cargo / empresa" htmlFor="authorRole">
            <input id="authorRole" className={inputClass} {...register('authorRole')} />
          </FormField>
        </div>

        <FormField label="Depoimento" htmlFor="text" error={errors.text?.message}>
          <textarea id="text" rows={4} className={textareaClass} {...register('text', { required: 'Obrigatório' })} />
        </FormField>

        <ImageUploader label="Foto (opcional)" value={avatarUrl} onChange={setAvatarUrl} folder="rocha-tech/testimonials" />

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Avaliação" htmlFor="rating">
            <select id="rating" className={inputClass} {...register('rating')}>
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} estrela{n > 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </FormField>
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
        </div>

        <label className="flex items-center gap-2.5 text-sm text-text2">
          <input type="checkbox" className="h-4 w-4 accent-accent" {...register('isActive')} />
          Ativo (visível no site)
        </label>

        <div className="flex justify-end gap-3 border-t border-border pt-6">
          <Button variant="ghost" type="button" onClick={() => navigate('/admin/depoimentos')}>
            Cancelar
          </Button>
          <Button variant="primary" type="submit" disabled={saving}>
            {saving ? 'Salvando…' : 'Salvar depoimento'}
          </Button>
        </div>
      </form>
    </div>
  )
}
