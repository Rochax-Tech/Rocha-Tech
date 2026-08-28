interface SectionTagProps {
  label: string
  centered?: boolean
}

export function SectionTag({ label, centered = false }: SectionTagProps) {
  return (
    <div
      className={`mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent ${
        centered ? 'justify-center' : ''
      }`}
    >
      <span className="h-px w-7 bg-accent" aria-hidden />
      {label}
      {centered && <span className="h-px w-7 bg-accent" aria-hidden />}
    </div>
  )
}
