import clsx from 'clsx'
import { ORDER_STATUSES, ORDER_STATUS_LABELS, type OrderStatus } from '@/types/order'

interface StatusPipelineProps {
  current: OrderStatus
  onChange: (status: OrderStatus) => void
}

const ACTIVE_FLOW: OrderStatus[] = ORDER_STATUSES.filter((s) => s !== 'cancelado')

export function StatusPipeline({ current, onChange }: StatusPipelineProps) {
  const currentIndex = ACTIVE_FLOW.indexOf(current)

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {ACTIVE_FLOW.map((status, i) => {
          const isDone = current !== 'cancelado' && i < currentIndex
          const isCurrent = status === current
          return (
            <button
              key={status}
              type="button"
              onClick={() => onChange(status)}
              className={clsx(
                'rounded-full border px-4 py-2 text-xs font-semibold transition-colors',
                isCurrent && 'border-accent bg-accent text-black',
                !isCurrent && isDone && 'border-green/30 bg-green/10 text-green',
                !isCurrent && !isDone && 'border-border2 bg-surface text-text2 hover:border-accent/40 hover:text-text',
              )}
            >
              {ORDER_STATUS_LABELS[status]}
            </button>
          )
        })}
        <button
          type="button"
          onClick={() => onChange('cancelado')}
          className={clsx(
            'rounded-full border px-4 py-2 text-xs font-semibold transition-colors',
            current === 'cancelado'
              ? 'border-red/40 bg-red/15 text-red'
              : 'border-border2 bg-surface text-text3 hover:border-red/30 hover:text-red',
          )}
        >
          Cancelar pedido
        </button>
      </div>
    </div>
  )
}
