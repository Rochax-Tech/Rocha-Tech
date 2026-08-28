import type { Service } from '@/types/service'
import type { PortfolioProject } from '@/types/portfolioProject'
import type { Testimonial } from '@/types/testimonial'
import type { HeroContent, AboutContent, ContactContent, FooterContent } from '@/types/siteContent'
import { SERVICE_SLUGS } from './constants'

const now = Date.now()

export const MOCK_SERVICES: Service[] = [
  {
    id: SERVICE_SLUGS.SITES_IA,
    slug: SERVICE_SLUGS.SITES_IA,
    name: 'Sites e Sistemas com IA',
    shortDescription: 'Sites institucionais, landing pages e sistemas web desenvolvidos com o auxílio de Inteligência Artificial — rápido, moderno e sem custo de agência tradicional.',
    description:
      'Do site vitrine ao sistema completo com painel de gestão: uso Inteligência Artificial no processo de criação para entregar produtos digitais modernos em muito menos tempo do que o desenvolvimento tradicional, sem abrir mão de qualidade, performance e um design que realmente comunica o valor do seu negócio.',
    icon: '⚡',
    coverImageUrl: '',
    bannerImageUrl: '',
    gallery: [],
    features: [
      { title: 'Landing pages de alta conversão', description: 'Páginas focadas em transformar visitantes em clientes, com copy e estrutura pensadas para vender.' },
      { title: 'Sistemas web personalizados', description: 'Painéis, dashboards e ferramentas internas sob medida para o fluxo do seu negócio.' },
      { title: 'Integração com IA', description: 'Automatizações e funcionalidades inteligentes quando fazem sentido para o seu produto.' },
      { title: 'Performance e responsividade', description: 'Sites rápidos, otimizados e impecáveis em qualquer dispositivo.' },
    ],
    applications: ['Sites institucionais', 'Landing pages', 'E-commerces e vitrines', 'Sistemas internos de gestão', 'Plataformas personalizadas'],
    technologies: ['React', 'TypeScript', 'Firebase', 'IA generativa'],
    relatedProjectIds: [],
    ctaLabel: 'Solicitar orçamento',
    order: 0,
    isPublished: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: SERVICE_SLUGS.DESIGN,
    slug: SERVICE_SLUGS.DESIGN,
    name: 'Design',
    shortDescription: 'Identidade visual, apresentações e materiais gráficos que constroem uma marca profissional — não apenas "uma arte", mas uma comunicação visual coerente para o seu negócio.',
    description:
      'Construo identidade visual pensando em como sua marca vai se comunicar em todos os pontos de contato: redes sociais, apresentações, materiais impressos e digitais. O resultado é um conjunto visual coeso que transmite profissionalismo e reforça a percepção de valor do seu negócio.',
    icon: '🎨',
    coverImageUrl: '',
    bannerImageUrl: '',
    gallery: [],
    features: [
      { title: 'Identidade visual completa', description: 'Logotipo, paleta de cores, tipografia e diretrizes de uso da marca.' },
      { title: 'Apresentações profissionais', description: 'Slides e materiais para reuniões, propostas comerciais e pitches.' },
      { title: 'Materiais gráficos', description: 'Posts, banners, artes para redes sociais e campanhas.' },
      { title: 'Evolução de marca', description: 'Redesign e atualização de marcas que já existem, mas precisam evoluir.' },
    ],
    applications: ['Novos negócios', 'Rebranding', 'Redes sociais', 'Materiais comerciais', 'Apresentações e pitch decks'],
    technologies: [],
    relatedProjectIds: [],
    ctaLabel: 'Solicitar orçamento',
    order: 1,
    isPublished: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: SERVICE_SLUGS.VIDEOS,
    slug: SERVICE_SLUGS.VIDEOS,
    name: 'Vídeos Editados',
    shortDescription: 'Edição de vídeos com ritmo, cortes precisos e acabamento profissional para redes sociais, divulgação e campanhas.',
    description:
      'Edição de vídeo focada em ritmo e retenção: cortes dinâmicos, correção de cor, trilha sonora e legendas quando necessário. Ideal para quem já grava conteúdo e precisa transformar isso em vídeos prontos para publicar.',
    icon: '🎬',
    coverImageUrl: '',
    bannerImageUrl: '',
    gallery: [],
    features: [
      { title: 'Cortes dinâmicos', description: 'Ritmo pensado para prender atenção do início ao fim.' },
      { title: 'Correção de cor', description: 'Acabamento visual profissional em qualquer material bruto.' },
      { title: 'Legendas e trilha sonora', description: 'Vídeos prontos para consumo com ou sem áudio.' },
    ],
    applications: ['Reels e conteúdo para redes sociais', 'Vídeos institucionais', 'Divulgação de produtos e serviços'],
    technologies: [],
    relatedProjectIds: [],
    ctaLabel: 'Solicitar orçamento',
    order: 2,
    isPublished: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: SERVICE_SLUGS.MASCOTES,
    slug: SERVICE_SLUGS.MASCOTES,
    name: 'Mascotes com Inteligência Artificial',
    shortDescription: 'Criação de personagens e mascotes com IA — um jeito criativo e diferenciado de dar identidade e personalidade à sua marca.',
    description:
      'Desenvolvo mascotes exclusivos usando Inteligência Artificial: da concepção visual do personagem à criação de vídeos e conteúdos com ele. É uma forma de humanizar a marca e criar um elemento visual memorável e único, que já vem ganhando força como diferencial competitivo.',
    icon: '✨',
    coverImageUrl: '',
    bannerImageUrl: '',
    gallery: [],
    features: [
      { title: 'Criação do personagem', description: 'Desenvolvimento visual único, alinhado à identidade da marca.' },
      { title: 'Personalidade e identidade', description: 'Definição de tom de voz e comportamento do mascote.' },
      { title: 'Vídeos com o personagem', description: 'Conteúdo em vídeo protagonizado pelo mascote criado.' },
    ],
    applications: ['Marcas que querem se humanizar', 'Conteúdo diferenciado para redes sociais', 'Campanhas criativas'],
    technologies: ['IA generativa'],
    relatedProjectIds: [],
    ctaLabel: 'Solicitar orçamento',
    order: 3,
    isPublished: true,
    createdAt: now,
    updatedAt: now,
  },
]

export const MOCK_PROJECTS: PortfolioProject[] = [
  {
    id: 'projeto-01',
    title: 'Projeto 01',
    slug: 'projeto-01',
    description: 'Site completo desenvolvido com foco em conversão e apresentação de produtos.',
    coverImageUrl: '',
    gallery: [],
    category: 'Site completo',
    technologies: ['React', 'IA'],
    link: 'https://tourmaline-kangaroo-4c2858.netlify.app/',
    client: '',
    projectDate: now,
    relatedServiceId: SERVICE_SLUGS.SITES_IA,
    isFeatured: true,
    isPublished: true,
    order: 0,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'projeto-02',
    title: 'Projeto 02',
    slug: 'projeto-02',
    description: 'Site completo com identidade visual moderna e experiência responsiva.',
    coverImageUrl: '',
    gallery: [],
    category: 'Site completo',
    technologies: ['React', 'IA'],
    link: 'https://thriving-stardust-6230c5.netlify.app/',
    client: '',
    projectDate: now,
    relatedServiceId: SERVICE_SLUGS.SITES_IA,
    isFeatured: true,
    isPublished: true,
    order: 1,
    createdAt: now,
    updatedAt: now,
  },
]

export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    authorName: 'Cliente satisfeita',
    authorRole: 'Loja de moda feminina',
    text: 'Profissional demais! Me entregou o site muito antes do prazo e ainda me ensinou a mexer. Minha loja cresceu bastante depois do site.',
    rating: 5,
    avatarUrl: '',
    relatedServiceId: SERVICE_SLUGS.SITES_IA,
    isActive: true,
    order: 0,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 't2',
    authorName: 'Cliente satisfeito',
    authorRole: 'Empresa de serviços',
    text: 'Esperava algo básico e recebi um site incrível. O painel de controle facilitou muito minha rotina. Super recomendo!',
    rating: 5,
    avatarUrl: '',
    relatedServiceId: SERVICE_SLUGS.SITES_IA,
    isActive: true,
    order: 1,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 't3',
    authorName: 'Cliente satisfeita',
    authorRole: 'E-commerce',
    text: 'Ótimo custo-benefício! Em poucos dias meu negócio ganhou uma presença digital profissional. Já indiquei para vários amigos.',
    rating: 5,
    avatarUrl: '',
    relatedServiceId: SERVICE_SLUGS.SITES_IA,
    isActive: true,
    order: 2,
    createdAt: now,
    updatedAt: now,
  },
]

export const MOCK_HERO: HeroContent = {
  badgeText: 'Disponível para novos projetos',
  titleLine1: 'Tecnologia, IA e design',
  titleAccent: 'que movem seu negócio.',
  subtitle:
    'Sites, sistemas, identidade visual, vídeos e mascotes com Inteligência Artificial — soluções digitais completas para marcas que querem se destacar.',
  stat1Value: 'IA',
  stat1Label: 'Tecnologia de ponta',
  stat2Value: '4',
  stat2Label: 'Serviços especializados',
  stat3Value: '∞',
  stat3Label: 'Possibilidades',
}

export const MOCK_ABOUT: AboutContent = {
  tag: 'Sobre',
  title: 'Um profissional, um ecossistema de soluções digitais.',
  paragraphs: [
    'Sou desenvolvedor e criador digital especializado em unir tecnologia, Inteligência Artificial e design para transformar ideias em produtos reais.',
    'Trabalho em quatro frentes complementares — sites e sistemas, design, vídeo e mascotes com IA — para que o seu negócio tenha uma presença digital completa e coerente, do primeiro contato até a conversão.',
  ],
}

export const MOCK_CONTACT: ContactContent = {
  whatsapp: '',
  email: '',
  instagramHandle: '@rocha_tech27',
  instagramUrl: 'https://www.instagram.com/rocha_tech27',
}

export const MOCK_FOOTER: FooterContent = {
  copyrightText: `© ${new Date().getFullYear()} Rocha Tech · Todos os direitos reservados`,
}
