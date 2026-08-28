import { useRef, useState } from 'react'
import { uploadToCloudinary } from '@/lib/cloudinary'

interface ImageUploaderProps {
  label: string
  value: string
  onChange: (url: string) => void
  folder: string
  accept?: string
}

export function ImageUploader({ label, value, onChange, folder, accept = 'image/*' }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')

  const onFileSelected = async (file: File) => {
    setError('')
    setUploading(true)
    setProgress(0)
    try {
      const result = await uploadToCloudinary(file, folder, setProgress)
      onChange(result.url)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Falha no upload.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <p className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-text2">{label}</p>
      <div className="flex items-center gap-4">
        <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border2 bg-bg2">
          {value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="text-2xl text-text3">🖼️</span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) void onFileSelected(file)
              e.target.value = ''
            }}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="rounded-lg border border-border2 bg-surface px-4 py-2 text-xs font-semibold text-text2 transition-colors hover:border-accent hover:text-accent disabled:opacity-50"
          >
            {uploading ? `Enviando… ${progress}%` : value ? 'Trocar imagem' : 'Enviar imagem'}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="text-left text-xs text-text3 transition-colors hover:text-red"
            >
              Remover
            </button>
          )}
        </div>
      </div>
      {error && <p className="mt-1.5 text-xs text-red">{error}</p>}
    </div>
  )
}
