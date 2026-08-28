import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataTable, type DataTableColumn } from '@/admin/components/DataTable'
import { StatusBadge } from '@/admin/components/StatusBadge'
import { useFirestoreCollection } from '@/admin/hooks/useFirestoreCollection'
import { orderBy } from '@/firebase/firestore'
import { formatDate } from '@/lib/formatters'
import { ORDER_STATUSES, ORDER_STATUS_LABELS, PREFERRED_CONTACT_LABELS, type Order } from '@/types/order'

export function OrdersList() {
  const { items, loading } = useFirestoreCollection<Order>('orders', [orderBy('createdAt', 'desc')])
  const navigate = useNavigate()
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const filtered = statusFilter === 'all' ? items : items.filter((o) => o.status === statusFilter)

  const columns: DataTableColumn<Order>[] = [
    { header: 'Cliente', render: (o) => <span className="font-medium text-text">{o.clientName}</span> },
    { header: 'Serviço', render: (o) => o.serviceName },
    { header: 'Contato', render: (o) => PREFERRED_CONTACT_LABELS[o.preferredContact] },
    { header: 'Data', render: (o) => formatDate(o.createdAt) },
    { header: 'Status', render: (o) => <StatusBadge status={o.status} /> },
  ]

  return (
    <div>
      <div className="mb-6">
        <h1 className="mb-1 font-display text-2xl font-bold text-text">Pedidos</h1>
        <p className="text-sm text-text2">Solicitações recebidas pelo site.</p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setStatusFilter('all')}
          className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
            statusFilter === 'all' ? 'border-accent bg-accent/10 text-accent' : 'border-border2 text-text2 hover:border-accent/40'
          }`}
        >
          Todos ({items.length})
        </button>
        {ORDER_STATUSES.map((status) => {
          const count = items.filter((o) => o.status === status).length
          return (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                statusFilter === status ? 'border-accent bg-accent/10 text-accent' : 'border-border2 text-text2 hover:border-accent/40'
              }`}
            >
              {ORDER_STATUS_LABELS[status]} ({count})
            </button>
          )
        })}
      </div>

      {loading ? (
        <p className="text-sm text-text2">Carregando…</p>
      ) : (
        <DataTable
          items={filtered}
          columns={columns}
          keyField={(o) => o.id}
          onRowClick={(o) => navigate(`/admin/pedidos/${o.id}`)}
          emptyMessage="Nenhum pedido nessa categoria."
        />
      )}
    </div>
  )
}
