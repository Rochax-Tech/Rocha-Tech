import { useEffect, useState } from 'react'
import { subscribeCollection, where, orderBy } from '@/firebase/firestore'
import type { Service } from '@/types/service'
import { MOCK_SERVICES } from '@/lib/mockData'

export function usePublishedServices() {
  const [services, setServices] = useState<Service[]>(MOCK_SERVICES)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = subscribeCollection<Service>(
      'services',
      [where('isPublished', '==', true), orderBy('order', 'asc')],
      (items) => {
        setServices(items.length > 0 ? items : MOCK_SERVICES)
        setLoading(false)
      },
      () => {
        setServices(MOCK_SERVICES)
        setLoading(false)
      },
    )
    return unsubscribe
  }, [])

  return { services, loading }
}

export function useServiceBySlug(slug: string | undefined) {
  const { services, loading } = usePublishedServices()
  const service = services.find((s) => s.slug === slug) ?? null
  return { service, loading }
}
