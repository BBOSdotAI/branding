import * as stylex from '@stylexjs/stylex'
import { getTranslations } from 'next-intl/server'
import { GROUP_ICONS } from '@/components/docs-nav/group-icons'
import { PageHeader } from '@/components/page-header'
import { shared } from '@/components/shared-styles'
import { Stack } from '@/components/stack'
import { Link } from '@/i18n/navigation'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'
import { DOC_GROUPS, DOCS, docHref } from '@/lib/docs-pages'
import { media } from '../../../../lib/breakpoints.stylex.ts'

type Props = PageProps<'/[locale]/docs'>

export const dynamicParams = false

export async function generateMetadata({ params }: Props) {
  const locale = await pageLocale(params)
  return { description: (await getTranslations('sections.docs'))('description'), alternates: pageAlternates(locale, DOCS) }
}

const styles = stylex.create({
  group: {
    display: 'grid',
    gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.tablet]: '176px minmax(0, 1fr)' },
    gap: { default: 'var(--os-space-2)', [media.tablet]: 'var(--os-space-8)' },
  },
  title: { display: 'flex', alignItems: 'center', gap: 'var(--os-space-2)', alignSelf: 'start', paddingBlock: '12px', fontSize: 'var(--os-size-body)', fontWeight: 600, lineHeight: 1.5 },
  icon: { flex: 'none', color: 'var(--os-muted)' },
  list: { margin: 0, padding: 0, listStyleType: 'none' },
  row: {
    display: 'grid',
    gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.wide]: '208px minmax(0, 1fr)' },
    columnGap: 'var(--os-space-6)',
    paddingBlock: '12px',
    borderTopWidth: 'var(--os-stroke)',
    borderTopStyle: 'solid',
    borderTopColor: 'var(--os-border)',
    backgroundColor: { default: 'transparent', ':hover': 'var(--os-tile)' },
  },
  text: { fontSize: 'var(--os-size-ui)', lineHeight: '24px' },
})

/** Every page of the docs, by group. */
export default async function DocsPage({ params }: Props) {
  await pageLocale(params)
  const t = await getTranslations()
  return (
    <Stack>
      <PageHeader title={t('sections.docs.title')} description={t('sections.docs.description')} />
      {DOC_GROUPS.map(({ group, paths }) => {
        const Icon = GROUP_ICONS[group]
        return (
          <section key={group} aria-labelledby={group} {...stylex.props(styles.group)}>
            <h2 id={group} {...stylex.props(styles.title)}><Icon size={16} aria-hidden {...stylex.props(styles.icon)} />{t(`docs.groups.${group}`)}</h2>
            <ul {...stylex.props(styles.list)}>
              {paths.map((path) => (
                <li key={path} {...stylex.props(shared.linkTile, styles.row)}>
                  <Link href={docHref(path)} {...stylex.props(shared.tileLink)}>{t(`docs.pages.${path}.title`)}</Link>
                  <span {...stylex.props(shared.muted, styles.text)}>{t(`docs.pages.${path}.description`)}</span>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </Stack>
  )
}
