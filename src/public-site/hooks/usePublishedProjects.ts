import { useEffect, useState } from 'react'
import { subscribeCollection, where, orderBy } from '@/firebase/firestore'
import type { PortfolioProject } from '@/types/portfolioProject'
import { MOCK_PROJECTS } from '@/lib/mockData'

export function usePublishedProjects() {
  const [projects, setProjects] = useState<PortfolioProject[]>(MOCK_PROJECTS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = subscribeCollection<PortfolioProject>(
      'portfolioProjects',
      [where('isPublished', '==', true), orderBy('order', 'asc')],
      (items) => {
        setProjects(items.length > 0 ? items : MOCK_PROJECTS)
        setLoading(false)
      },
      () => {
        setProjects(MOCK_PROJECTS)
        setLoading(false)
      },
    )
    return unsubscribe
  }, [])

  return { projects, loading }
}
