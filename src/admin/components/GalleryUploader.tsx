import { useRef, useState } from 'react'
import { uploadToCloudinary } from '@/lib/cloudinary'
import { SortableList } from '@/admin/components/SortableList'

export interface GalleryItem {
  url: string
  alt: string
  order: number
}

interface GalleryUploaderProps {
  label: string
  items: GalleryItem[]
  onChange: (items: GalleryItem[]) => void
  folder: string
}

export function GalleryUploader({ label, items, onChange, folder }: GalleryUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const withOrder = (list: GalleryItem[]) => list.map((item, i) => ({ ...item, order: i }))

  const onFilesSelected = async (files: FileList) => {
    setError('')
    setUploading(true)
    try {
      const uploaded: GalleryItem[] = []
      for (const file of Array.from(files)) {
        const result = await uploadToCloudinary(file, folder)
        uploaded.push({ url: result.url, alt: '', order: 0 })
      }
      onChange(withOrder([...items, ...uploaded]))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Falha no upload.')
    } finally {
      setUploading(false)
    }
  }

  const updateAlt = (url: string, alt: string) => {
    onChange(items.map((item) => (item.url === url ? { ...item, alt } : item)))
  }

  const removeItem = (url: string) => {
    onChange(withOrder(items.filter((item) => item.url !== url)))
  }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-wide text-text2">{label}</p>
        <div>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) void onFilesSelected(e.target.files)
              e.target.value = ''
            }}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="rounded-lg border border-border2 bg-surface px-3 py-1.5 text-xs font-semibold text-text2 transition-colors hover:border-accent hover:text-accent disabled:opacity-50"
          >
            {uploading ? 'Enviando…' : '+ Adicionar imagens'}
          </button>
        </div>
      </div>

      {error && <p className="mb-2 text-xs text-red">{error}</p>}

      {items.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border2 px-4 py-6 text-center text-xs text-text3">
          Nenhuma imagem na galeria ainda.
        </p>
      ) : (
        <SortableList
          items={[...items].sort((a, b) => a.order - b.order)}
          getId={(item) => item.url}
          onReorder={(newItems) => onChange(withOrder(newItems))}
          renderItem={(item) => (
            <div className="flex items-center gap-3 rounded-lg border border-border2 bg-bg2 p-2.5">
              <img src={item.url} alt="" className="h-14 w-14 flex-shrink-0 rounded-md object-cover" />
              <input
                value={item.alt}
                onChange={(e) => updateAlt(item.url, e.target.value)}
                placeholder="Texto alternativo (alt)"
                className="min-w-0 flex-1 rounded-md border border-border2 bg-surface px-3 py-2 text-xs text-text outline-none focus:border-accent"
              />
              <button
                type="button"
                onClick={() => removeItem(item.url)}
                className="flex-shrink-0 text-xs text-text3 transition-colors hover:text-red"
              >
                Remover
              </button>
            </div>
          )}
        />
      )}
    </div>
  )
}
