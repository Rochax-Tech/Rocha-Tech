import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '@/components/shared/Button'
import { Loader } from '@/components/shared/Loader'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { StatusPipeline } from '@/admin/components/StatusPipeline'
import { useFirestoreDoc } from '@/admin/hooks/useFirestoreDoc'
import { updateDoc, deleteDoc } from '@/firebase/firestore'
import { formatDateTime } from '@/lib/formatters'
import { PREFERRED_CONTACT_LABELS, ORDER_STATUS_LABELS, type Order, type OrderStatus } from '@/types/order'

function InfoRow({ label, value }: { label: string; value: string }) {
  if (!value) return null
  return (
    <div>
      <p className="mb-1 text-xs uppercase tracking-wide text-text3">{label}</p>
      <p className="text-sm text-text">{value}</p>
    </div>
  )
}

export function OrderDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { item: order, loading } = useFirestoreDoc<Order>('orders', id)
  const [notes, setNotes] = useState('')
  const [notesSaved, setNotesSaved] = useState(true)
  const [deleteOpen, setDeleteOpen] = useState(false)

  useEffect(() => {
    if (order) setNotes(order.internalNotes)
  }, [order])

  if (loading) return <Loader label="Carregando pedido…" />
  if (!order || !id) return <p className="text-text2">Pedido não encontrado.</p>

  const changeStatus = async (status: OrderStatus) => {
    if (status === order.status) return
    await updateDoc('orders', id, {
      status,
      statusHistory: [...order.statusHistory, { status, changedAt: Date.now(), note: '' }],
    })
  }

  const saveNotes = async () => {
    await updateDoc('orders', id, { internalNotes: notes })
    setNotesSaved(true)
  }

  const confirmDelete = async () => {
    await deleteDoc('orders', id)
    navigate('/admin/pedidos')
  }

  return (
    <div className="mx-auto max-w-3xl">
      <button type="button" onClick={() => navigate('/admin/pedidos')} className="mb-6 text-sm text-text2 hover:text-accent">
        ← Voltar
      </button>

      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="mb-1 font-display text-2xl font-bold text-text">{order.clientName}</h1>
          <p className="text-sm text-text2">
            {order.serviceName} · Recebido em {formatDateTime(order.createdAt)}
          </p>
        </div>
        <button type="button" onClick={() => setDeleteOpen(true)} className="text-xs font-medium text-text3 hover:text-red">
          Excluir pedido
        </button>
      </div>

      <div className="mb-8 rounded-2xl border border-border2 bg-surface p-6">
        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-text2">Status do pedido</p>
        <StatusPipeline current={order.status} onChange={changeStatus} />
      </div>

      <div className="mb-8 grid gap-6 rounded-2xl border border-border2 bg-surface p-6 sm:grid-cols-2">
        <InfoRow label="E-mail" value={order.clientEmail} />
        <InfoRow label="Telefone / WhatsApp" value={order.clientPhone} />
        <InfoRow label="Contato preferido" value={PREFERRED_CONTACT_LABELS[order.preferredContact]} />
        <InfoRow label="Orçamento estimado" value={order.estimatedBudget} />
        <InfoRow label="Prazo desejado" value={order.desiredDeadline} />
        <InfoRow label="Origem" value={order.source} />
      </div>

      <div className="mb-8 rounded-2xl border border-border2 bg-surface p-6">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-text2">Detalhes do projeto</p>
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-text">{order.projectDetails}</p>
      </div>

      <div className="mb-8 rounded-2xl border border-border2 bg-surface p-6">
        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-text2">Observações internas</p>
        <textarea
          rows={4}
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value)
            setNotesSaved(false)
          }}
          placeholder="Anotações visíveis só para você…"
          className="w-full resize-none rounded-lg border border-border2 bg-bg2 px-4 py-3 text-sm text-text outline-none transition-colors focus:border-accent"
        />
        <div className="mt-3 flex justify-end">
          <Button variant="ghost" onClick={saveNotes} disabled={notesSaved}>
            {notesSaved ? 'Salvo' : 'Salvar observações'}
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-border2 bg-surface p-6">
        <p className="mb-4 text-xs font-medium uppercase tracking-wide text-text2">Histórico</p>
        <div className="flex flex-col gap-4">
          {[...order.statusHistory].reverse().map((change, i) => (
            <div key={`${change.status}-${change.changedAt}-${i}`} className="flex items-start gap-3 text-sm">
              <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-accent" />
              <div>
                <p className="text-text">
                  {ORDER_STATUS_LABELS[change.status]}
                  {change.note && <span className="text-text2"> — {change.note}</span>}
                </p>
                <p className="text-xs text-text3">{formatDateTime(change.changedAt)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConfirmDialog
        isOpen={deleteOpen}
        title="Excluir pedido"
        description="Tem certeza que deseja excluir este pedido? Essa ação não pode ser desfeita."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteOpen(false)}
      />
    </div>
  )
}
