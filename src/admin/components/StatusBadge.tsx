import { Badge } from '@/components/shared/Badge'
import { ORDER_STATUS_LABELS, type OrderStatus } from '@/types/order'

const TONES: Record<OrderStatus, 'accent' | 'green' | 'amber' | 'red' | 'neutral'> = {
  novo: 'accent',
  em_analise: 'neutral',
  em_negociacao: 'amber',
  aprovado: 'green',
  em_producao: 'accent',
  concluido: 'green',
  cancelado: 'red',
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  return <Badge tone={TONES[status]}>{ORDER_STATUS_LABELS[status]}</Badge>
}
