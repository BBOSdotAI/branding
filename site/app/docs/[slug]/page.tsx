import { docsMetadata, DocsPage, DocsSection } from '@/components/docs/docs-page'
import { Markdown } from '@/components/docs/markdown'
import { ParticleModes } from '@/components/docs/particle-modes'
import { parseSections } from '@/lib/design-sections'
import { readKit } from '@/lib/kit-files'

export const dynamicParams = false

const PARTICLES = { id: 'particle-modes', title: 'Particle modes' }

export const generateStaticParams = () => parseSections(readKit('DESIGN.md')).map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: PageProps<'/docs/[slug]'>) {
  return docsMetadata((await params).slug)
}

export default async function DesignSectionPage({ params }: PageProps<'/docs/[slug]'>) {
  const { slug } = await params
  const { markdown } = parseSections(readKit('DESIGN.md')).find((section) => section.slug === slug)!
  const particles = slug === 'motion-micro-interaction'
  return (
    <DocsPage slug={slug} toc={particles ? [PARTICLES] : []}>
      <Markdown>{markdown}</Markdown>
      {particles && <DocsSection {...PARTICLES} text="Bấm để đổi kiểu. Bảng ở trên ghi khi nào dùng kiểu nào."><ParticleModes /></DocsSection>}
    </DocsPage>
  )
}
