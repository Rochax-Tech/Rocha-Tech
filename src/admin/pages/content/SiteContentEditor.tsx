import { useEffect, useState, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/shared/Button'
import { FormField, inputClass, textareaClass } from '@/admin/components/FormField'
import { useFirestoreDoc } from '@/admin/hooks/useFirestoreDoc'
import { setDocument } from '@/firebase/firestore'
import { MOCK_HERO, MOCK_ABOUT, MOCK_CONTACT, MOCK_FOOTER } from '@/lib/mockData'
import type { HeroContent, AboutContent, ContactContent, FooterContent } from '@/types/siteContent'

function SavedTag({ show }: { show: boolean }) {
  if (!show) return null
  return <span className="text-xs font-medium text-green">Salvo ✓</span>
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-border2 bg-surface p-6 sm:p-7">
      <h2 className="mb-5 font-display text-lg font-bold text-text">{title}</h2>
      {children}
    </div>
  )
}

function HeroSection() {
  const { item, loading } = useFirestoreDoc<HeroContent>('siteContent', 'hero')
  const { register, handleSubmit, reset } = useForm<HeroContent>({ defaultValues: MOCK_HERO })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (item) reset(item)
  }, [item, reset])

  if (loading) return null

  const onSubmit = async (values: HeroContent) => {
    await setDocument('siteContent', 'hero', values)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <Section title="Seção inicial (Hero)">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <FormField label="Texto do badge" htmlFor="badgeText">
          <input id="badgeText" className={inputClass} {...register('badgeText')} />
        </FormField>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Título (linha 1)" htmlFor="titleLine1">
            <input id="titleLine1" className={inputClass} {...register('titleLine1')} />
          </FormField>
          <FormField label="Título (linha destaque)" htmlFor="titleAccent">
            <input id="titleAccent" className={inputClass} {...register('titleAccent')} />
          </FormField>
        </div>
        <FormField label="Subtítulo" htmlFor="subtitle">
          <textarea id="subtitle" rows={2} className={textareaClass} {...register('subtitle')} />
        </FormField>
        <div className="grid gap-4 sm:grid-cols-3">
          {(['1', '2', '3'] as const).map((n) => (
            <div key={n} className="grid gap-2">
              <input placeholder="Valor" className={inputClass} {...register(`stat${n}Value` as const)} />
              <input placeholder="Legenda" className={inputClass} {...register(`stat${n}Label` as const)} />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-end gap-3">
          <SavedTag show={saved} />
          <Button variant="primary" type="submit">
            Salvar
          </Button>
        </div>
      </form>
    </Section>
  )
}

function AboutSection() {
  const { item, loading } = useFirestoreDoc<AboutContent>('siteContent', 'about')
  const [tag, setTag] = useState(MOCK_ABOUT.tag)
  const [title, setTitle] = useState(MOCK_ABOUT.title)
  const [paragraphs, setParagraphs] = useState(MOCK_ABOUT.paragraphs.join('\n\n'))
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (item) {
      setTag(item.tag)
      setTitle(item.title)
      setParagraphs(item.paragraphs.join('\n\n'))
    }
  }, [item])

  if (loading) return null

  const onSave = async () => {
    await setDocument('siteContent', 'about', {
      tag,
      title,
      paragraphs: paragraphs.split('\n\n').map((p) => p.trim()).filter(Boolean),
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <Section title="Sobre">
      <div className="flex flex-col gap-5">
        <FormField label="Tag da seção" htmlFor="about-tag">
          <input id="about-tag" className={inputClass} value={tag} onChange={(e) => setTag(e.target.value)} />
        </FormField>
        <FormField label="Título" htmlFor="about-title">
          <input id="about-title" className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} />
        </FormField>
        <FormField label="Parágrafos" htmlFor="about-paragraphs" hint="Separe parágrafos diferentes com uma linha em branco.">
          <textarea
            id="about-paragraphs"
            rows={6}
            className={textareaClass}
            value={paragraphs}
            onChange={(e) => setParagraphs(e.target.value)}
          />
        </FormField>
        <div className="flex items-center justify-end gap-3">
          <SavedTag show={saved} />
          <Button variant="primary" onClick={onSave}>
            Salvar
          </Button>
        </div>
      </div>
    </Section>
  )
}

function ContactSection() {
  const { item, loading } = useFirestoreDoc<ContactContent>('siteContent', 'contact')
  const { register, handleSubmit, reset } = useForm<ContactContent>({ defaultValues: MOCK_CONTACT })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (item) reset(item)
  }, [item, reset])

  if (loading) return null

  const onSubmit = async (values: ContactContent) => {
    await setDocument('siteContent', 'contact', values)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <Section title="Contato">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="WhatsApp" htmlFor="whatsapp" hint="Opcional">
            <input id="whatsapp" className={inputClass} {...register('whatsapp')} />
          </FormField>
          <FormField label="E-mail" htmlFor="email" hint="Opcional">
            <input id="email" className={inputClass} {...register('email')} />
          </FormField>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="@ do Instagram" htmlFor="instagramHandle">
            <input id="instagramHandle" className={inputClass} {...register('instagramHandle')} />
          </FormField>
          <FormField label="Link do Instagram" htmlFor="instagramUrl">
            <input id="instagramUrl" className={inputClass} {...register('instagramUrl')} />
          </FormField>
        </div>
        <div className="flex items-center justify-end gap-3">
          <SavedTag show={saved} />
          <Button variant="primary" type="submit">
            Salvar
          </Button>
        </div>
      </form>
    </Section>
  )
}

function FooterSection() {
  const { item, loading } = useFirestoreDoc<FooterContent>('siteContent', 'footer')
  const { register, handleSubmit, reset } = useForm<FooterContent>({ defaultValues: MOCK_FOOTER })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (item) reset(item)
  }, [item, reset])

  if (loading) return null

  const onSubmit = async (values: FooterContent) => {
    await setDocument('siteContent', 'footer', values)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <Section title="Rodapé">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <FormField label="Texto de copyright" htmlFor="copyrightText">
          <input id="copyrightText" className={inputClass} {...register('copyrightText')} />
        </FormField>
        <div className="flex items-center justify-end gap-3">
          <SavedTag show={saved} />
          <Button variant="primary" type="submit">
            Salvar
          </Button>
        </div>
      </form>
    </Section>
  )
}

export function SiteContentEditor() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div>
        <h1 className="mb-1 font-display text-2xl font-bold text-text">Conteúdo do site</h1>
        <p className="text-sm text-text2">Textos e informações gerais exibidos no site público.</p>
      </div>
      <HeroSection />
      <AboutSection />
      <ContactSection />
      <FooterSection />
    </div>
  )
}
