import { useContactContent, useFooterContent } from '@/public-site/hooks/useSiteContent'

export function Footer() {
  const contact = useContactContent()
  const footer = useFooterContent()

  return (
    <footer className="relative z-10 flex flex-col items-center gap-4 border-t border-border px-6 py-10 text-center sm:flex-row sm:justify-between sm:px-10 sm:text-left">
      <div className="font-display text-lg font-extrabold text-gradient">Rocha Tech</div>
      <p className="text-xs text-text3">{footer.copyrightText}</p>
      {contact.instagramUrl && (
        <a
          href={contact.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-text2 transition-colors hover:text-accent"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
          {contact.instagramHandle}
        </a>
      )}
    </footer>
  )
}
