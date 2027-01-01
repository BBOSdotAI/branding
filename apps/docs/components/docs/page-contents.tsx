import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { shared } from '@/components/shared-styles'
import type { Heading } from '@/lib/docs-text'
import { media } from '../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  nav: {
    alignSelf: 'start',
    padding: { default: 'var(--os-space-4)', [media.wide]: 0 },
    backgroundColor: { default: 'var(--os-tile)', [media.wide]: 'transparent' },
    position: { default: 'static', [media.wide]: 'sticky' },
    top: '104px',
    fontSize: 'var(--os-size-ui)',
  },
  title: { fontWeight: 500 },
  list: { margin: 0, padding: 0, listStyleType: 'none' },
  link: {
    display: 'flex',
    alignItems: 'center',
    minHeight: 'var(--os-control)',
    paddingBlock: 'var(--os-space-1)',
    color: { default: 'var(--os-muted)', ':hover': 'var(--os-text)' },
    textDecoration: 'none',
  },
})

/** The parts of a page: in a column of its own when there is room, or else above the text. */
export function PageContents({ headings }: { headings: Heading[] }) {
  const t = useTranslations('docs')
  return (
    <nav aria-labelledby="on-this-page" {...stylex.props(shared.tile, styles.nav)}>
      <p id="on-this-page" {...stylex.props(styles.title)}>{t('onThisPage')}</p>
      <ul {...stylex.props(styles.list)}>
        {headings.map(({ id, title }) => <li key={id}><a href={`#${id}`} {...stylex.props(styles.link)}>{title}</a></li>)}
      </ul>
    </nav>
  )
}
