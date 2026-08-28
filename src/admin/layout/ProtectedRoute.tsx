import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '@/admin/context/AuthContext'
import { Loader } from '@/components/shared/Loader'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()

  if (loading) return <Loader label="Verificando acesso…" />
  if (!user) return <Navigate to="/admin/login" replace />

  return <>{children}</>
}
