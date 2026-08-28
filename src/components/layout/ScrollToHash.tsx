import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Rola suavemente até o elemento referenciado pelo hash da URL após cada navegação. */
export function ScrollToHash() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }
    const id = hash.replace('#', '')
    const scrollToTarget = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    const timeout = setTimeout(scrollToTarget, 80)
    return () => clearTimeout(timeout)
  }, [hash, pathname])

  return null
}
