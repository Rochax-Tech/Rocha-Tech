export interface Testimonial {
  id: string
  authorName: string
  authorRole: string
  text: string
  rating: number
  avatarUrl: string
  relatedServiceId: string
  isActive: boolean
  order: number
  createdAt: number
  updatedAt: number
}

export type TestimonialInput = Omit<Testimonial, 'id' | 'createdAt' | 'updatedAt'>
