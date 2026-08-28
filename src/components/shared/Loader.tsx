export function Loader({ label = 'Carregando…' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-text2">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-border2 border-t-accent" />
      <span className="text-sm">{label}</span>
    </div>
  )
}

export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-surface2 ${className}`} />
}
