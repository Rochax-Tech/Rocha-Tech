import {
  addDoc,
  collection,
  deleteDoc as firestoreDeleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc as firestoreUpdateDoc,
  where,
  type DocumentData,
  type QueryConstraint,
} from 'firebase/firestore'
import { db } from './config'

function withId<T>(id: string, data: DocumentData): T {
  return { id, ...data } as T
}

export async function getCollection<T>(
  collectionName: string,
  constraints: QueryConstraint[] = [],
): Promise<T[]> {
  const q = query(collection(db, collectionName), ...constraints)
  const snapshot = await getDocs(q)
  return snapshot.docs.map((d) => withId<T>(d.id, d.data()))
}

export function subscribeCollection<T>(
  collectionName: string,
  constraints: QueryConstraint[],
  onData: (items: T[]) => void,
  onError?: (error: Error) => void,
) {
  const q = query(collection(db, collectionName), ...constraints)
  return onSnapshot(
    q,
    (snapshot) => onData(snapshot.docs.map((d) => withId<T>(d.id, d.data()))),
    onError,
  )
}

export async function getDocById<T>(collectionName: string, id: string): Promise<T | null> {
  const ref = doc(db, collectionName, id)
  const snapshot = await getDoc(ref)
  if (!snapshot.exists()) return null
  return withId<T>(snapshot.id, snapshot.data())
}

export function subscribeDoc<T>(
  collectionName: string,
  id: string,
  onData: (item: T | null) => void,
) {
  const ref = doc(db, collectionName, id)
  return onSnapshot(ref, (snapshot) => {
    onData(snapshot.exists() ? withId<T>(snapshot.id, snapshot.data()) : null)
  })
}

export async function createDoc(
  collectionName: string,
  data: DocumentData,
  customId?: string,
): Promise<string> {
  const timestamp = Date.now()
  const payload = { ...data, createdAt: timestamp, updatedAt: timestamp }
  if (customId) {
    await setDoc(doc(db, collectionName, customId), payload)
    return customId
  }
  const ref = await addDoc(collection(db, collectionName), payload)
  return ref.id
}

export async function updateDoc(
  collectionName: string,
  id: string,
  data: DocumentData,
): Promise<void> {
  await firestoreUpdateDoc(doc(db, collectionName, id), { ...data, updatedAt: Date.now() })
}

export async function setDocument(
  collectionName: string,
  id: string,
  data: DocumentData,
): Promise<void> {
  await setDoc(doc(db, collectionName, id), { ...data, updatedAt: Date.now() }, { merge: true })
}

export async function deleteDoc(collectionName: string, id: string): Promise<void> {
  await firestoreDeleteDoc(doc(db, collectionName, id))
}

export { where, orderBy, query, collection }
