import { useState, type ReactNode } from 'react'
import { AdminSidebar } from './AdminSidebar'

export function AdminLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-bg text-text lg:flex">
      <div className="flex items-center justify-between border-b border-border bg-bg2 px-5 py-4 lg:hidden">
        <p className="font-display text-lg font-extrabold text-gradient">Rocha Tech</p>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Abrir menu"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border2 text-text2"
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden" onClick={() => setMobileOpen(false)}>
          <AdminSidebar />
        </div>
      )}

      <div className="hidden lg:block">
        <AdminSidebar />
      </div>

      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">{children}</main>
    </div>
  )
}
