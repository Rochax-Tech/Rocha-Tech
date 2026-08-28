import { Modal } from '@/components/shared/Modal'
import { Button } from '@/components/shared/Button'

interface ConfirmDialogProps {
  isOpen: boolean
  title: string
  description: string
  confirmLabel?: string
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel = 'Excluir',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal isOpen={isOpen} onClose={onCancel} title={title} maxWidthClassName="max-w-sm">
      <p className="mb-6 text-sm text-text2">{description}</p>
      <div className="flex justify-end gap-3">
        <Button variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
        <button
          type="button"
          onClick={onConfirm}
          className="rounded-lg border border-red/40 bg-red/10 px-5 py-2.5 text-sm font-semibold text-red transition-colors hover:bg-red/20"
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  )
}
