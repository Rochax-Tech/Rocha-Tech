import { useEffect, useState } from 'react'
import type { QueryConstraint } from 'firebase/firestore'
import { subscribeCollection } from '@/firebase/firestore'

export function useFirestoreCollection<T>(collectionName: string, constraints: QueryConstraint[] = []) {
  const [items, setItems] = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    const unsubscribe = subscribeCollection<T>(
      collectionName,
      constraints,
      (data) => {
        setItems(data)
        setLoading(false)
        setError(null)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )
    return unsubscribe
  }, [collectionName, JSON.stringify(constraints.map((c) => String(c)))])

  return { items, loading, error }
}
