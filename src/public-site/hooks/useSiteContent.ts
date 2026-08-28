import { useEffect, useState } from 'react'
import { subscribeDoc } from '@/firebase/firestore'
import { MOCK_HERO, MOCK_ABOUT, MOCK_CONTACT, MOCK_FOOTER } from '@/lib/mockData'
import type { HeroContent, AboutContent, ContactContent, FooterContent } from '@/types/siteContent'

function useSiteContentDoc<T extends object>(docId: string, fallback: T): T {
  const [content, setContent] = useState<T>(fallback)

  useEffect(() => {
    const unsubscribe = subscribeDoc<T & { id: string }>('siteContent', docId, (doc) => {
      setContent(doc ?? fallback)
    })
    return unsubscribe
  }, [docId])

  return content
}

export function useHeroContent(): HeroContent {
  return useSiteContentDoc('hero', MOCK_HERO)
}

export function useAboutContent(): AboutContent {
  return useSiteContentDoc('about', MOCK_ABOUT)
}

export function useContactContent(): ContactContent {
  return useSiteContentDoc('contact', MOCK_CONTACT)
}

export function useFooterContent(): FooterContent {
  return useSiteContentDoc('footer', MOCK_FOOTER)
}
