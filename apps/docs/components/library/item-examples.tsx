import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { CodeBlock } from '@/components/code-block'
import { Section } from '@/components/stack'
import type { Example } from '@/lib/examples'
import { media } from '../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  example: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '6px' },
  title: { margin: 0, paddingBlock: 'var(--os-space-1)', fontSize: 'var(--os-size-body)', fontWeight: 600 },
  centered: { justifyContent: 'center' },
  preview: {
    padding: { default: 'var(--os-space-4)', [media.tablet]: 'var(--os-space-8)' },
    borderRadius: 'var(--os-radius-lg)',
    backgroundColor: 'var(--os-tile)',
  },
})

/** Every example that the stage above does not already show. */
export function ItemExamples({ examples }: { examples: Example[] }) {
  const t = useTranslations('library.page')
  return (
    <Section id="examples" title={t('examples')}>
      {examples.map(({ key, title, lang, code, Preview }) => (
        <div key={key} {...stylex.props(styles.example)}>
          <h3 lang={lang} {...stylex.props(styles.title)}>{title}</h3>
          <div role="group" aria-label={`${t('preview')}: ${title}`} data-preview={key} {...stylex.props(styles.preview)}>
            <div className={`preview ${stylex.props(styles.centered).className}`}><Preview /></div>
          </div>
          <CodeBlock text={code} name={title} />
        </div>
      ))}
    </Section>
  )
}
