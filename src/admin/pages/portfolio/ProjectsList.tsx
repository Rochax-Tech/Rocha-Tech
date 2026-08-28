import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/shared/Button'
import { Badge } from '@/components/shared/Badge'
import { SortableList } from '@/admin/components/SortableList'
import { ConfirmDialog } from '@/admin/components/ConfirmDialog'
import { useFirestoreCollection } from '@/admin/hooks/useFirestoreCollection'
import { orderBy, updateDoc, deleteDoc } from '@/firebase/firestore'
import type { PortfolioProject } from '@/types/portfolioProject'

export function ProjectsList() {
  const { items, loading } = useFirestoreCollection<PortfolioProject>('portfolioProjects', [orderBy('order', 'asc')])
  const navigate = useNavigate()
  const [deleteTarget, setDeleteTarget] = useState<PortfolioProject | null>(null)

  const persistOrder = async (newItems: PortfolioProject[]) => {
    await Promise.all(newItems.map((item, i) => updateDoc('portfolioProjects', item.id, { order: i })))
  }

  const togglePublished = async (project: PortfolioProject) => {
    await updateDoc('portfolioProjects', project.id, { isPublished: !project.isPublished })
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    await deleteDoc('portfolioProjects', deleteTarget.id)
    setDeleteTarget(null)
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="mb-1 font-display text-2xl font-bold text-text">Portfólio</h1>
          <p className="text-sm text-text2">Arraste para reordenar como aparecem no site.</p>
        </div>
        <Button variant="primary" onClick={() => navigate('/admin/portfolio/novo')}>
          + Novo projeto
        </Button>
      </div>

      {loading ? (
        <p className="text-sm text-text2">Carregando…</p>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-border2 bg-surface px-6 py-12 text-center text-sm text-text2">
          Nenhum projeto cadastrado ainda.
        </div>
      ) : (
        <SortableList
          items={items}
          getId={(p) => p.id}
          onReorder={persistOrder}
          renderItem={(project) => (
            <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border2 bg-surface p-4">
              <div className="h-11 w-11 flex-shrink-0 overflow-hidden rounded-lg border border-border2 bg-surface2">
                {project.coverImageUrl && <img src={project.coverImageUrl} alt="" className="h-full w-full object-cover" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-text">{project.title}</p>
                <p className="truncate text-xs text-text2">{project.category}</p>
              </div>
              {project.isFeatured && <Badge tone="accent">Destaque</Badge>}
              <Badge tone={project.isPublished ? 'green' : 'neutral'}>{project.isPublished ? 'Publicado' : 'Rascunho'}</Badge>
              <button
                type="button"
                onClick={() => togglePublished(project)}
                className="text-xs font-medium text-text2 transition-colors hover:text-accent"
              >
                {project.isPublished ? 'Ocultar' : 'Publicar'}
              </button>
              <Link to={`/admin/portfolio/${project.id}`} className="text-xs font-medium text-accent hover:underline">
                Editar
              </Link>
              <button
                type="button"
                onClick={() => setDeleteTarget(project)}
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
        title="Excluir projeto"
        description={`Tem certeza que deseja excluir "${deleteTarget?.title}"? Essa ação não pode ser desfeita.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
