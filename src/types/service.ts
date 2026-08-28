export interface ServiceGalleryItem {
  url: string
  alt: string
  order: number
}

export interface ServiceFeature {
  title: string
  description: string
}

export interface Service {
  id: string // doc id = slug
  slug: string
  name: string
  shortDescription: string
  description: string
  icon: string
  coverImageUrl: string
  bannerImageUrl: string
  gallery: ServiceGalleryItem[]
  features: ServiceFeature[]
  applications: string[]
  technologies: string[]
  relatedProjectIds: string[]
  ctaLabel: string
  order: number
  isPublished: boolean
  createdAt: number
  updatedAt: number
}

export type ServiceInput = Omit<Service, 'id' | 'createdAt' | 'updatedAt'>
