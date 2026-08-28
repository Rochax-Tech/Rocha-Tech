import type { ReactNode } from 'react'

export interface DataTableColumn<T> {
  header: string
  render: (item: T) => ReactNode
  className?: string
}

interface DataTableProps<T> {
  items: T[]
  columns: DataTableColumn<T>[]
  keyField: (item: T) => string
  emptyMessage?: string
  onRowClick?: (item: T) => void
}

export function DataTable<T>({ items, columns, keyField, emptyMessage = 'Nenhum item encontrado.', onRowClick }: DataTableProps<T>) {
  if (items.length === 0) {
    return <div className="rounded-xl border border-border2 bg-surface px-6 py-12 text-center text-sm text-text2">{emptyMessage}</div>
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border2 bg-surface">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-border2 text-xs uppercase tracking-wide text-text3">
            {columns.map((col) => (
              <th key={col.header} className={`px-5 py-3.5 font-medium ${col.className ?? ''}`}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr
              key={keyField(item)}
              onClick={() => onRowClick?.(item)}
              className={`border-b border-border last:border-none ${onRowClick ? 'cursor-pointer transition-colors hover:bg-surface2' : ''}`}
            >
              {columns.map((col) => (
                <td key={col.header} className={`px-5 py-4 align-middle text-text2 ${col.className ?? ''}`}>
                  {col.render(item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
