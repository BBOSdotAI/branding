import * as stylex from '@stylexjs/stylex'
import { type CardPreview, LazyPreview } from '@/components/library/lazy-preview'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'

export type CardItem = {
  href: string
  name: string
  description: string
  group: string
  preview: CardPreview
  /** Set when the text is not in the language of the page. */
  lang?: 'en'
}

const styles = stylex.create({
  list: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(300px, 100%), 1fr))',
    columnGap: 'var(--os-space-4)',
    rowGap: 'var(--os-space-6)',
    margin: 0,
    padding: 0,
    listStyleType: 'none',
  },
  card: {
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignContent: 'start',
    borderRadius: 'var(--os-radius-lg)',
    outline: { default: null, ':has(:focus-visible)': '2px solid var(--os-accent)' },
    outlineOffset: { default: null, ':has(:focus-visible)': '4px' },
  },
  text: { paddingTop: '12px', paddingInline: 'var(--os-space-1)', fontSize: 'var(--os-size-ui)' },
  // Beside the preview and not around it: an example can have links of its own.
  link: {
    fontWeight: 500,
    textDecoration: { default: 'none', ':is(li:hover *)': 'underline' },
    outline: { default: null, ':focus-visible': 'none' },
    '::after': { content: '""', position: 'absolute', inset: 0 },
  },
  description: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
})

export function ResourceCards({ items }: { items: CardItem[] }) {
  return (
    <ul {...stylex.props(styles.list)}>
      {items.map(({ href, name, description, preview, lang }) => (
        <li key={href} {...stylex.props(styles.card)}>
          <LazyPreview preview={preview} />
          <div {...stylex.props(styles.text)}>
            <Link href={href} lang={lang} {...stylex.props(styles.link)}>{name}</Link>
            <p lang={lang} {...stylex.props(shared.muted, styles.description)}>{description}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
