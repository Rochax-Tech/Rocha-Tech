import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import clsx from 'clsx'

type Variant = 'primary' | 'secondary' | 'ghost'

const base =
  'relative inline-flex items-center justify-center gap-2.5 rounded-lg font-semibold tracking-wide transition-all duration-300 overflow-hidden whitespace-nowrap'

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-black px-8 py-4 text-[15px] hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'text-text2 border border-border2 px-6 py-4 text-[15px] hover:text-text hover:border-white/25 hover:bg-surface',
  ghost:
    'text-text2 border border-border2 px-5 py-3 text-sm hover:text-accent hover:border-accent hover:bg-accent/5',
}

interface CommonProps {
  variant?: Variant
  children: ReactNode
  className?: string
}

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' }

type LinkProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a' }

function Sheen() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full"
    />
  )
}

export function Button({ variant = 'primary', children, className, as = 'button', ...props }: ButtonProps | LinkProps) {
  const classes = clsx(base, variants[variant], 'group', className)

  if (as === 'a') {
    const { href, ...rest } = props as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a href={href} className={classes} {...rest}>
        {variant === 'primary' && <Sheen />}
        <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
      </a>
    )
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {variant === 'primary' && <Sheen />}
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </button>
  )
}
