import { Link } from 'react-router-dom'
import { orderBy } from '@/firebase/firestore'
import { useFirestoreCollection } from '@/admin/hooks/useFirestoreCollection'
import { StatusBadge } from '@/admin/components/StatusBadge'
import { formatRelative } from '@/lib/formatters'
import type { Order } from '@/types/order'
import type { Service } from '@/types/service'
import type { PortfolioProject } from '@/types/portfolioProject'

function StatCard({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <div className="rounded-2xl border border-border2 bg-surface p-6">
      <p className="mb-2 text-xs uppercase tracking-wide text-text3">{label}</p>
      <p className={`font-display text-3xl font-extrabold ${tone}`}>{value}</p>
    </div>
  )
}

export function Dashboard() {
  const { items: orders, loading } = useFirestoreCollection<Order>('orders', [orderBy('createdAt', 'desc')])
  const { items: services } = useFirestoreCollection<Service>('services')
  const { items: projects } = useFirestoreCollection<PortfolioProject>('portfolioProjects')

  const newOrders = orders.filter((o) => o.status === 'novo')
  const activeOrders = orders.filter((o) => !['concluido', 'cancelado'].includes(o.status))

  return (
    <div>
      <h1 className="mb-1 font-display text-2xl font-bold text-text">Dashboard</h1>
      <p className="mb-8 text-sm text-text2">Visão geral do seu negócio.</p>

      <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Pedidos novos" value={newOrders.length} tone="text-accent" />
        <StatCard label="Em andamento" value={activeOrders.length} tone="text-amber" />
        <StatCard label="Serviços ativos" value={services.filter((s) => s.isPublished).length} tone="text-green" />
        <StatCard label="Projetos publicados" value={projects.filter((p) => p.isPublished).length} tone="text-text" />
      </div>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-text">Pedidos recentes</h2>
        <Link to="/admin/pedidos" className="text-sm text-accent hover:underline">
          Ver todos →
        </Link>
      </div>

      {loading ? (
        <p className="text-sm text-text2">Carregando…</p>
      ) : orders.length === 0 ? (
        <div className="rounded-xl border border-border2 bg-surface px-6 py-10 text-center text-sm text-text2">
          Nenhum pedido recebido ainda.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {orders.slice(0, 6).map((order) => (
            <Link
              key={order.id}
              to={`/admin/pedidos/${order.id}`}
              className="flex flex-col gap-2 rounded-xl border border-border2 bg-surface p-5 transition-colors hover:border-accent/40 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm font-semibold text-text">{order.clientName}</p>
                <p className="text-xs text-text2">
                  {order.serviceName} · {formatRelative(order.createdAt)}
                </p>
              </div>
              <StatusBadge status={order.status} />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
