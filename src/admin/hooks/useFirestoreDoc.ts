import { useEffect, useState } from 'react'
import { subscribeDoc } from '@/firebase/firestore'

export function useFirestoreDoc<T>(collectionName: string, id: string | undefined) {
  const [item, setItem] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) {
      setItem(null)
      setLoading(false)
      return
    }
    setLoading(true)
    const unsubscribe = subscribeDoc<T>(collectionName, id, (data) => {
      setItem(data)
      setLoading(false)
    })
    return unsubscribe
  }, [collectionName, id])

  return { item, loading }
}
