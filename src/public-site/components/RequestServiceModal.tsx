import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Modal } from '@/components/shared/Modal'
import { Button } from '@/components/shared/Button'
import { createDoc } from '@/firebase/firestore'
import { PREFERRED_CONTACTS, PREFERRED_CONTACT_LABELS } from '@/types/order'
import type { Service } from '@/types/service'

const schema = z.object({
  clientName: z.string().min(2, 'Informe seu nome completo.').max(200),
  clientEmail: z.string().email('E-mail inválido.'),
  clientPhone: z.string().min(8, 'Informe um telefone/WhatsApp válido.').max(30),
  preferredContact: z.enum(PREFERRED_CONTACTS),
  projectDetails: z.string().min(10, 'Conte um pouco mais sobre o projeto.').max(5000),
  estimatedBudget: z.string().max(120),
  desiredDeadline: z.string().max(120),
})

type FormValues = z.infer<typeof schema>

interface RequestServiceModalProps {
  service: Service | null
  isOpen: boolean
  onClose: () => void
}

export function RequestServiceModal({ service, isOpen, onClose }: RequestServiceModalProps) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { preferredContact: 'whatsapp' },
  })

  useEffect(() => {
    if (isOpen) {
      setStatus('idle')
      reset({ preferredContact: 'whatsapp' })
    }
  }, [isOpen, reset])

  if (!service) return null

  const onSubmit = async (values: FormValues) => {
    setStatus('submitting')
    try {
      await createDoc('orders', {
        serviceId: service.id,
        serviceName: service.name,
        clientName: values.clientName,
        clientEmail: values.clientEmail,
        clientPhone: values.clientPhone,
        preferredContact: values.preferredContact,
        projectDetails: values.projectDetails,
        estimatedBudget: values.estimatedBudget || '',
        desiredDeadline: values.desiredDeadline || '',
        status: 'novo',
        internalNotes: '',
        statusHistory: [{ status: 'novo', changedAt: Date.now(), note: 'Solicitação recebida pelo site.' }],
        source: 'site',
      })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Solicitar: ${service.name}`} maxWidthClassName="max-w-xl">
      {status === 'success' ? (
        <div className="py-6 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-green/30 bg-green/10 text-2xl text-green">
            ✓
          </div>
          <h4 className="mb-2 font-display text-xl font-bold text-text">Pedido enviado!</h4>
          <p className="mb-6 text-sm text-text2">
            Recebi sua solicitação para <strong className="text-text">{service.name}</strong>. Vou entrar em contato
            em breve pelo canal que você preferir.
          </p>
          <Button variant="primary" onClick={onClose}>
            Fechar
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-text2" htmlFor="clientName">
              Nome completo
            </label>
            <input
              id="clientName"
              className="w-full rounded-lg border border-border2 bg-surface px-4 py-3 text-sm text-text outline-none transition-colors focus:border-accent"
              {...register('clientName')}
            />
            {errors.clientName && <p className="mt-1 text-xs text-red">{errors.clientName.message}</p>}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-text2" htmlFor="clientEmail">
                E-mail
              </label>
              <input
                id="clientEmail"
                type="email"
                className="w-full rounded-lg border border-border2 bg-surface px-4 py-3 text-sm text-text outline-none transition-colors focus:border-accent"
                {...register('clientEmail')}
              />
              {errors.clientEmail && <p className="mt-1 text-xs text-red">{errors.clientEmail.message}</p>}
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-text2" htmlFor="clientPhone">
                WhatsApp / telefone
              </label>
              <input
                id="clientPhone"
                className="w-full rounded-lg border border-border2 bg-surface px-4 py-3 text-sm text-text outline-none transition-colors focus:border-accent"
                {...register('clientPhone')}
              />
              {errors.clientPhone && <p className="mt-1 text-xs text-red">{errors.clientPhone.message}</p>}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-text2" htmlFor="preferredContact">
              Prefere ser contatado por
            </label>
            <select
              id="preferredContact"
              className="w-full rounded-lg border border-border2 bg-surface px-4 py-3 text-sm text-text outline-none transition-colors focus:border-accent"
              {...register('preferredContact')}
            >
              {PREFERRED_CONTACTS.map((c) => (
                <option key={c} value={c}>
                  {PREFERRED_CONTACT_LABELS[c]}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-text2" htmlFor="estimatedBudget">
                Orçamento estimado <span className="normal-case text-text3">(opcional)</span>
              </label>
              <input
                id="estimatedBudget"
                placeholder="Ex: R$ 1.500"
                className="w-full rounded-lg border border-border2 bg-surface px-4 py-3 text-sm text-text outline-none transition-colors focus:border-accent"
                {...register('estimatedBudget')}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-text2" htmlFor="desiredDeadline">
                Prazo desejado <span className="normal-case text-text3">(opcional)</span>
              </label>
              <input
                id="desiredDeadline"
                placeholder="Ex: 2 semanas"
                className="w-full rounded-lg border border-border2 bg-surface px-4 py-3 text-sm text-text outline-none transition-colors focus:border-accent"
                {...register('desiredDeadline')}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-text2" htmlFor="projectDetails">
              Conte sobre o projeto
            </label>
            <textarea
              id="projectDetails"
              rows={4}
              placeholder="O que você precisa, referências, contexto do negócio..."
              className="w-full resize-none rounded-lg border border-border2 bg-surface px-4 py-3 text-sm text-text outline-none transition-colors focus:border-accent"
              {...register('projectDetails')}
            />
            {errors.projectDetails && <p className="mt-1 text-xs text-red">{errors.projectDetails.message}</p>}
          </div>

          {status === 'error' && (
            <p className="rounded-lg border border-red/30 bg-red/10 px-4 py-3 text-sm text-red">
              Não foi possível enviar sua solicitação agora. Tente novamente em instantes.
            </p>
          )}

          <Button variant="primary" type="submit" className="mt-1 w-full" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Enviando…' : '✦ Enviar solicitação'}
          </Button>
        </form>
      )}
    </Modal>
  )
}
