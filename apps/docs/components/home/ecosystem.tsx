import * as stylex from '@stylexjs/stylex'
import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { HomeSection } from '@/components/home/section'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import { ITEMS, LIBRARY } from '@/lib/resources'
import { NPM } from '@/lib/site'
import { media } from '../../lib/breakpoints.stylex.ts'

const PARTS = [
  { key: 'library', href: LIBRARY },
  { key: 'core', name: '@88os/core', href: `${NPM}/core` },
  { key: 'cli', name: '@88os/cli', href: `${NPM}/cli` },
  { key: 'mcp', name: '88os mcp', href: `${NPM}/cli#mcp-server` },
  { key: 'design', name: 'DESIGN.md', href: '/DESIGN.md' },
] as const

const styles = stylex.create({
  list: { display: 'grid', margin: 0, padding: 0, listStyleType: 'none' },
  part: {
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: { default: 'minmax(0, 1fr) auto', [media.tablet]: 'minmax(0, 3fr) minmax(0, 7fr) auto' },
    columnGap: 'var(--os-space-4)',
    rowGap: 'var(--os-space-1)',
    paddingBlock: 'var(--os-space-4)',
    borderBottomWidth: 'var(--os-stroke)',
    borderBottomStyle: 'solid',
    borderBottomColor: { default: 'var(--os-border)', ':hover': 'var(--os-border-strong)' },
    outline: { default: null, ':has(:focus-visible)': '2px solid var(--os-text)' },
    outlineOffset: { default: null, ':has(:focus-visible)': '2px' },
  },
  // The whole row leads there.
  name: {
    fontWeight: 600,
    textDecoration: 'none',
    outline: { default: null, ':focus-visible': 'none' },
    '::after': { content: '""', position: 'absolute', inset: 0 },
  },
  code: { fontFamily: 'var(--os-font-mono)', fontWeight: 400 },
  text: { gridRow: { default: 2, [media.tablet]: 1 }, gridColumn: { default: '1 / -1', [media.tablet]: 2 } },
  arrow: { gridRow: 1, gridColumn: { default: 2, [media.tablet]: 3 } },
})

export function Ecosystem() {
  const t = useTranslations('home.parts')
  const counts = { items: ITEMS.length, components: ITEMS.filter(({ doc }) => doc.delivery === 'package').length }
  return (
    <HomeSection title={t('title')} text={t('text')}>
      <ul {...stylex.props(styles.list)}>
        {PARTS.map((part) => {
          const name = 'name' in part ? part.name : t('library.title')
          const link = stylex.props(styles.name, 'name' in part && styles.code)
          return (
            <li key={part.key} {...stylex.props(styles.part)}>
              {part.key === 'library' ? <Link href={part.href} {...link}>{name}</Link> : <a href={part.href} {...link}>{name}</a>}
              <p {...stylex.props(shared.muted, styles.text)}>{t(`${part.key}.text`, counts)}</p>
              <ArrowRight size={20} aria-hidden {...stylex.props(styles.arrow)} />
            </li>
          )
        })}
      </ul>
    </HomeSection>
  )
}
