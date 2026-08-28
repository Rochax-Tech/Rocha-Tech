import type { ReactNode } from 'react'

interface FormFieldProps {
  label: string
  htmlFor?: string
  error?: string
  hint?: string
  children: ReactNode
  className?: string
}

export function FormField({ label, htmlFor, error, hint, children, className }: FormFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-text2">
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-text3">{hint}</p>}
      {error && <p className="mt-1 text-xs text-red">{error}</p>}
    </div>
  )
}

export const inputClass =
  'w-full rounded-lg border border-border2 bg-bg2 px-4 py-2.5 text-sm text-text outline-none transition-colors focus:border-accent'

export const textareaClass = `${inputClass} resize-none`
