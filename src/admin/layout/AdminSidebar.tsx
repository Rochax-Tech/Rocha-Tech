import { NavLink } from 'react-router-dom'
import clsx from 'clsx'
import { signOut } from '@/firebase/auth'

const LINKS = [
  { to: '/admin', label: 'Dashboard', icon: '◈', end: true },
  { to: '/admin/pedidos', label: 'Pedidos', icon: '📋' },
  { to: '/admin/servicos', label: 'Serviços', icon: '⚡' },
  { to: '/admin/portfolio', label: 'Portfólio', icon: '🖼️' },
  { to: '/admin/depoimentos', label: 'Depoimentos', icon: '💬' },
  { to: '/admin/conteudo', label: 'Conteúdo do site', icon: '⚙️' },
]

export function AdminSidebar() {
  return (
    <aside className="flex h-full w-full flex-col border-r border-border bg-bg2 p-5 lg:w-64">
      <p className="mb-8 px-2 font-display text-lg font-extrabold text-gradient">Rocha Tech</p>
      <nav className="flex flex-1 flex-col gap-1">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive ? 'bg-accent/10 text-accent' : 'text-text2 hover:bg-surface hover:text-text',
              )
            }
          >
            <span aria-hidden>{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
      <button
        type="button"
        onClick={() => signOut()}
        className="mt-6 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-text3 transition-colors hover:bg-surface hover:text-red"
      >
        <span aria-hidden>↩</span>
        Sair
      </button>
    </aside>
  )
}
