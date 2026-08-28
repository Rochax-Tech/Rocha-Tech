import type { ReactNode } from 'react'
import clsx from 'clsx'

type Tone = 'accent' | 'green' | 'amber' | 'red' | 'neutral'

const tones: Record<Tone, string> = {
  accent: 'bg-accent/10 border-accent/30 text-accent',
  green: 'bg-green/10 border-green/30 text-green',
  amber: 'bg-amber/10 border-amber/30 text-amber',
  red: 'bg-red/10 border-red/30 text-red',
  neutral: 'bg-surface2 border-border2 text-text2',
}

export function Badge({ children, tone = 'neutral', className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
