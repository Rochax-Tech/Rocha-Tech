import { useState, type FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { signIn } from '@/firebase/auth'
import { useAuth } from '@/admin/context/AuthContext'
import { Button } from '@/components/shared/Button'

export function Login() {
  const { user, loading } = useAuth()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!loading && user) {
    const from = (location.state as { from?: string } | null)?.from ?? '/admin'
    return <Navigate to={from} replace />
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await signIn(email, password)
    } catch {
      setError('E-mail ou senha incorretos.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="bg-grid flex min-h-screen items-center justify-center bg-bg px-6">
      <div className="w-full max-w-sm rounded-2xl border border-border2 bg-surface p-8">
        <p className="mb-1 font-display text-lg font-extrabold text-gradient">Rocha Tech</p>
        <h1 className="mb-8 text-xl font-bold text-text">Painel administrativo</h1>

        <form onSubmit={onSubmit} className="flex flex-col gap-5">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-text2">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-border2 bg-bg2 px-4 py-3 text-sm text-text outline-none transition-colors focus:border-accent"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-text2">
              Senha
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-border2 bg-bg2 px-4 py-3 text-sm text-text outline-none transition-colors focus:border-accent"
            />
          </div>

          {error && <p className="rounded-lg border border-red/30 bg-red/10 px-4 py-2.5 text-sm text-red">{error}</p>}

          <Button variant="primary" type="submit" className="w-full" disabled={submitting}>
            {submitting ? 'Entrando…' : 'Entrar'}
          </Button>
        </form>
      </div>
    </div>
  )
}
