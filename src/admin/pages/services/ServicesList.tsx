import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/shared/Button'
import { Badge } from '@/components/shared/Badge'
import { SortableList } from '@/admin/components/SortableList'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { useFirestoreCollection } from '@/admin/hooks/useFirestoreCollection'
import { orderBy, updateDoc, deleteDoc } from '@/firebase/firestore'
import type { Service } from '@/types/service'

export function ServicesList() {
  const { items, loading } = useFirestoreCollection<Service>('services', [orderBy('order', 'asc')])
  const navigate = useNavigate()
  const [deleteTarget, setDeleteTarget] = useState<Service | null>(null)

  const persistOrder = async (newItems: Service[]) => {
    await Promise.all(newItems.map((item, i) => updateDoc('services', item.id, { order: i })))
  }

  const togglePublished = async (service: Service) => {
    await updateDoc('services', service.id, { isPublished: !service.isPublished })
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    await deleteDoc('services', deleteTarget.id)
    setDeleteTarget(null)
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="mb-1 font-display text-2xl font-bold text-text">Serviços</h1>
          <p className="text-sm text-text2">Arraste para reordenar como aparecem no site.</p>
        </div>
        <Button variant="primary" onClick={() => navigate('/admin/servicos/novo')}>
          + Novo serviço
        </Button>
      </div>

      {loading ? (
        <p className="text-sm text-text2">Carregando…</p>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-border2 bg-surface px-6 py-12 text-center text-sm text-text2">
          Nenhum serviço cadastrado ainda.
        </div>
      ) : (
        <SortableList
          items={items}
          getId={(s) => s.id}
          onReorder={persistOrder}
          renderItem={(service) => (
            <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border2 bg-surface p-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg border border-border2 bg-surface2 text-xl">
                {service.icon}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-text">{service.name}</p>
                <p className="truncate text-xs text-text2">{service.shortDescription}</p>
              </div>
              <Badge tone={service.isPublished ? 'green' : 'neutral'}>{service.isPublished ? 'Publicado' : 'Rascunho'}</Badge>
              <button
                type="button"
                onClick={() => togglePublished(service)}
                className="text-xs font-medium text-text2 transition-colors hover:text-accent"
              >
                {service.isPublished ? 'Ocultar' : 'Publicar'}
              </button>
              <Link to={`/admin/servicos/${service.id}`} className="text-xs font-medium text-accent hover:underline">
                Editar
              </Link>
              <button
                type="button"
                onClick={() => setDeleteTarget(service)}
                className="text-xs font-medium text-text3 transition-colors hover:text-red"
              >
                Excluir
              </button>
            </div>
          )}
        />
      )}

      <ConfirmDialog
        isOpen={deleteTarget !== null}
        title="Excluir serviço"
        description={`Tem certeza que deseja excluir "${deleteTarget?.name}"? Essa ação não pode ser desfeita.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
