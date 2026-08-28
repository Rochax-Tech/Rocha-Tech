export const ORDER_STATUSES = [
  'novo',
  'em_analise',
  'em_negociacao',
  'aprovado',
  'em_producao',
  'concluido',
  'cancelado',
] as const

export type OrderStatus = (typeof ORDER_STATUSES)[number]

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  novo: 'Novo',
  em_analise: 'Em análise',
  em_negociacao: 'Em negociação',
  aprovado: 'Aprovado',
  em_producao: 'Em produção',
  concluido: 'Concluído',
  cancelado: 'Cancelado',
}

export const PREFERRED_CONTACTS = ['whatsapp', 'email', 'instagram', 'phone'] as const
export type PreferredContact = (typeof PREFERRED_CONTACTS)[number]

export const PREFERRED_CONTACT_LABELS: Record<PreferredContact, string> = {
  whatsapp: 'WhatsApp',
  email: 'E-mail',
  instagram: 'Instagram',
  phone: 'Telefone',
}

export interface OrderStatusChange {
  status: OrderStatus
  changedAt: number
  note: string
}

export interface Order {
  id: string
  serviceId: string
  serviceName: string
  clientName: string
  clientEmail: string
  clientPhone: string
  preferredContact: PreferredContact
  projectDetails: string
  estimatedBudget: string
  desiredDeadline: string
  status: OrderStatus
  internalNotes: string
  statusHistory: OrderStatusChange[]
  source: string
  createdAt: number
  updatedAt: number
}

export type OrderInput = Omit<
  Order,
  'id' | 'status' | 'internalNotes' | 'statusHistory' | 'createdAt' | 'updatedAt'
>
