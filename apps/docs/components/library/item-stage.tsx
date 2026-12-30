import type { Locale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { CodeBlock } from '@/components/code-block'
import { PreviewStage } from '@/components/library/preview-stage'
import { TEMPLATE_CODE } from '@/generated/templates'
import { getPathname } from '@/i18n/navigation'
import { readExamples } from '@/lib/examples'
import { FRAMES, type Item, itemId, itemText, previewPath } from '@/lib/resources'

/** What the reader sees first: the element to change, or else the first example, or the page that is copied. */
export async function ItemStage({ item, locale }: { item: Item, locale: Locale }) {
  const { entry } = item
  const id = itemId(item)
  const { name } = itemText(item, locale)
  const t = await getTranslations('library.page')
  if (!entry) {
    const files = TEMPLATE_CODE[id].map((file) => <CodeBlock key={file.name} text={file.code} label={file.name} name={file.name} />)
    return <PreviewStage title={`${t('preview')}: ${name}`} src={getPathname({ locale, href: previewPath(item) })} frame={FRAMES[id] ?? {}} code={files} />
  }
  const { examples: [first], Playground } = await readExamples(entry, locale)
  if (Playground) return <PreviewStage title={`${t('preview')}: ${name}`} Preview={Playground} playground={entry.playground} />
  return (
    <PreviewStage
      title={`${t('preview')}: ${first.title}`}
      Preview={first.Preview}
      example={first.key}
      code={<CodeBlock text={first.code} label={t('code')} name={first.title} />}
    />
  )
}
