import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useContactContent } from '@/public-site/hooks/useSiteContent'

const NAV_LINKS = [
  { label: 'Como funciona', href: '/#processo' },
  { label: 'Serviços', href: '/#servicos' },
  { label: 'Portfólio', href: '/#portfolio' },
  { label: 'Depoimentos', href: '/#depoimentos' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const contact = useContactContent()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-6 py-4 transition-colors duration-300 sm:px-10 ${
        scrolled ? 'glass border-b border-border' : 'border-b border-transparent'
      }`}
    >
      <Link to="/" className="font-display text-xl font-extrabold tracking-tight text-gradient" onClick={() => setMenuOpen(false)}>
        Rocha Tech
      </Link>

      <ul className="hidden items-center gap-8 lg:flex">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link to={link.href} className="group relative text-sm font-medium text-text2 transition-colors hover:text-text">
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          </li>
        ))}
      </ul>

      <a
        href={contact.instagramUrl || 'https://www.instagram.com/'}
        target="_blank"
        rel="noreferrer"
        className="hidden rounded-md border border-accent px-6 py-2.5 text-sm font-semibold tracking-wide text-accent transition-all duration-300 hover:bg-accent hover:text-black hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] lg:inline-block"
      >
        Falar agora →
      </a>

      <button
        type="button"
        aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((v) => !v)}
        className="relative z-[110] flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
      >
        <motion.span
          animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
          className="h-0.5 w-6 origin-center bg-text transition-colors"
        />
        <motion.span animate={menuOpen ? { opacity: 0 } : { opacity: 1 }} className="h-0.5 w-6 bg-text" />
        <motion.span
          animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
          className="h-0.5 w-6 origin-center bg-text transition-colors"
        />
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-grid fixed inset-0 z-[105] flex flex-col items-center justify-center gap-10 bg-bg lg:hidden"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
              >
                <Link
                  to={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-3xl font-bold text-text transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.a
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * NAV_LINKS.length }}
              href={contact.instagramUrl || 'https://www.instagram.com/'}
              target="_blank"
              rel="noreferrer"
              className="mt-4 rounded-md bg-accent px-8 py-3.5 text-sm font-bold text-black"
              onClick={() => setMenuOpen(false)}
            >
              Falar agora →
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
