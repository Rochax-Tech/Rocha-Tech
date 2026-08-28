import { useEffect, useState } from 'react'
import { subscribeCollection, where, orderBy } from '@/firebase/firestore'
import type { Testimonial } from '@/types/testimonial'
import { MOCK_TESTIMONIALS } from '@/lib/mockData'

export function useActiveTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(MOCK_TESTIMONIALS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = subscribeCollection<Testimonial>(
      'testimonials',
      [where('isActive', '==', true), orderBy('order', 'asc')],
      (items) => {
        setTestimonials(items.length > 0 ? items : MOCK_TESTIMONIALS)
        setLoading(false)
      },
      () => {
        setTestimonials(MOCK_TESTIMONIALS)
        setLoading(false)
      },
    )
    return unsubscribe
  }, [])

  return { testimonials, loading }
}
