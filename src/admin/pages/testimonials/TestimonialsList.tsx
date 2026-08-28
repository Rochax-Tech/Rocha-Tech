import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/shared/Button'
import { Badge } from '@/components/shared/Badge'
import { SortableList } from '@/admin/components/SortableList'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { useFirestoreCollection } from '@/admin/hooks/useFirestoreCollection'
import { orderBy, updateDoc, deleteDoc } from '@/firebase/firestore'
import type { Testimonial } from '@/types/testimonial'

export function TestimonialsList() {
  const { items, loading } = useFirestoreCollection<Testimonial>('testimonials', [orderBy('order', 'asc')])
  const navigate = useNavigate()
  const [deleteTarget, setDeleteTarget] = useState<Testimonial | null>(null)

  const persistOrder = async (newItems: Testimonial[]) => {
    await Promise.all(newItems.map((item, i) => updateDoc('testimonials', item.id, { order: i })))
  }

  const toggleActive = async (t: Testimonial) => {
    await updateDoc('testimonials', t.id, { isActive: !t.isActive })
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    await deleteDoc('testimonials', deleteTarget.id)
    setDeleteTarget(null)
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="mb-1 font-display text-2xl font-bold text-text">Depoimentos</h1>
          <p className="text-sm text-text2">Arraste para reordenar como aparecem no site.</p>
        </div>
        <Button variant="primary" onClick={() => navigate('/admin/depoimentos/novo')}>
          + Novo depoimento
        </Button>
      </div>

      {loading ? (
        <p className="text-sm text-text2">Carregando…</p>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-border2 bg-surface px-6 py-12 text-center text-sm text-text2">
          Nenhum depoimento cadastrado ainda.
        </div>
      ) : (
        <SortableList
          items={items}
          getId={(t) => t.id}
          onReorder={persistOrder}
          renderItem={(t) => (
            <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border2 bg-surface p-4">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-text">{t.authorName}</p>
                <p className="truncate text-xs text-text2">{t.authorRole}</p>
              </div>
              <span className="text-xs text-amber">{'★'.repeat(t.rating)}</span>
              <Badge tone={t.isActive ? 'green' : 'neutral'}>{t.isActive ? 'Ativo' : 'Inativo'}</Badge>
              <button type="button" onClick={() => toggleActive(t)} className="text-xs font-medium text-text2 transition-colors hover:text-accent">
                {t.isActive ? 'Desativar' : 'Ativar'}
              </button>
              <Link to={`/admin/depoimentos/${t.id}`} className="text-xs font-medium text-accent hover:underline">
                Editar
              </Link>
              <button type="button" onClick={() => setDeleteTarget(t)} className="text-xs font-medium text-text3 transition-colors hover:text-red">
                Excluir
              </button>
            </div>
          )}
        />
      )}

      <ConfirmDialog
        isOpen={deleteTarget !== null}
        title="Excluir depoimento"
        description={`Tem certeza que deseja excluir o depoimento de "${deleteTarget?.authorName}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
