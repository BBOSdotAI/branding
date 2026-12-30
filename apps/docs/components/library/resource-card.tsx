import { Tag } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { type CardPreview, LazyPreview } from '@/components/library/lazy-preview'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'

export type CardItem = {
  href: string
  name: string
  description: string
  /** Other names for it, for the search. Not shown. */
  keywords?: string
  kind: string
  group: string
  preview: CardPreview
  /** Words of the kind, and of the status when it is not stable. */
  tags: string[]
  /** Set when the text is not in the language of the page. */
  lang?: 'en'
}

const styles = stylex.create({
  list: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(256px, 100%), 1fr))',
    gap: 'var(--os-space-4)',
    margin: 0,
    padding: 0,
    listStyleType: 'none',
  },
  card: {
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gridTemplateRows: 'auto 1fr',
    overflow: 'hidden',
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: { default: 'var(--os-border)', ':hover': 'var(--os-border-strong)' },
    borderRadius: 'var(--os-radius)',
    backgroundColor: 'var(--os-surface)',
    outline: { default: null, ':has(:focus-visible)': '2px solid var(--os-text)' },
    outlineOffset: { default: null, ':has(:focus-visible)': '2px' },
  },
  text: { display: 'grid', alignContent: 'start', gap: 'var(--os-space-2)', padding: 'var(--os-space-4)', overflowWrap: 'anywhere' },
  // Beside the preview and not around it: an example can have links of its own.
  link: {
    fontWeight: 600,
    textDecoration: 'none',
    outline: { default: null, ':focus-visible': 'none' },
    '::after': { content: '""', position: 'absolute', inset: 0 },
  },
  description: { fontSize: 'var(--os-size-ui)' },
  tags: { display: 'flex', flexWrap: 'wrap', gap: 'var(--os-space-2)' },
})

export function ResourceCards({ items }: { items: CardItem[] }) {
  return (
    <ul {...stylex.props(styles.list)}>
      {items.map(({ href, name, description, preview, tags, lang }) => (
        <li key={href} {...stylex.props(styles.card)}>
          <LazyPreview preview={preview} />
          <div {...stylex.props(styles.text)}>
            <Link href={href} lang={lang} {...stylex.props(styles.link)}>{name}</Link>
            <p lang={lang} {...stylex.props(shared.muted, styles.description)}>{description}</p>
            {tags.length > 0 && <div {...stylex.props(styles.tags)}>{tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>}
          </div>
        </li>
      ))}
    </ul>
  )
}
