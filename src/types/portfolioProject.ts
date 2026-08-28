export interface ProjectGalleryItem {
  url: string
  alt: string
  order: number
}

export interface PortfolioProject {
  id: string
  title: string
  slug: string
  description: string
  coverImageUrl: string
  gallery: ProjectGalleryItem[]
  category: string
  technologies: string[]
  link: string
  client: string
  projectDate: number
  relatedServiceId: string
  isFeatured: boolean
  isPublished: boolean
  order: number
  createdAt: number
  updatedAt: number
}

export type PortfolioProjectInput = Omit<PortfolioProject, 'id' | 'createdAt' | 'updatedAt'>
