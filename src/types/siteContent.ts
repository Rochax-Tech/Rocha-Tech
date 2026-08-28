export interface HeroContent {
  badgeText: string
  titleLine1: string
  titleAccent: string
  subtitle: string
  stat1Value: string
  stat1Label: string
  stat2Value: string
  stat2Label: string
  stat3Value: string
  stat3Label: string
}

export interface AboutContent {
  tag: string
  title: string
  paragraphs: string[]
}

export interface ContactContent {
  whatsapp: string
  email: string
  instagramHandle: string
  instagramUrl: string
}

export interface FooterContent {
  copyrightText: string
}

export interface SiteConfigContent {
  categories: string[]
}
