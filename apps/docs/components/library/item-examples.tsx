import * as stylex from '@stylexjs/stylex'
import type { Locale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { CodeBlock } from '@/components/code-block'
import { Section } from '@/components/stack'
import type { ComponentEntry } from '@/lib/component-entry'
import { readExamples } from '@/lib/examples'
import { media } from '../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  example: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-2)' },
  title: { margin: 0, fontSize: 'var(--os-size-body)', fontWeight: 600 },
  preview: {
    padding: { default: 'var(--os-space-4)', [media.tablet]: 'var(--os-space-8)' },
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: 'var(--os-border)',
    borderRadius: 'var(--os-radius)',
  },
})

/** Every example that the stage above does not already show. */
export async function ItemExamples({ entry, locale }: { entry: ComponentEntry, locale: Locale }) {
  const t = await getTranslations('library.page')
  const { examples } = await readExamples(entry, locale)
  const shown = entry.playground ? examples : examples.slice(1)
  if (!shown.length) return null
  return (
    <Section title={t('examples')}>
      {shown.map(({ key, title, lang, code, Preview }) => (
        <div key={key} {...stylex.props(styles.example)}>
          <h3 lang={lang} {...stylex.props(styles.title)}>{title}</h3>
          <div role="group" aria-label={`${t('preview')}: ${title}`} data-preview={key} {...stylex.props(styles.preview)}>
            <div className="preview"><Preview /></div>
          </div>
          <CodeBlock text={code} label={t('code')} name={title} />
        </div>
      ))}
    </Section>
  )
}
