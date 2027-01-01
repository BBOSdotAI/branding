import * as stylex from '@stylexjs/stylex'
import { getTranslations } from 'next-intl/server'
import { PageHeader } from '@/components/page-header'
import { shared } from '@/components/shared-styles'
import { Section, Stack } from '@/components/stack'
import { Link } from '@/i18n/navigation'
import { pageLocale } from '@/i18n/page-locale'
import { pageAlternates } from '@/lib/alternates'
import { DOC_GROUPS, DOCS, docHref } from '@/lib/docs-pages'

type Props = PageProps<'/[locale]/docs'>

export const dynamicParams = false

export async function generateMetadata({ params }: Props) {
  const locale = await pageLocale(params)
  return { description: (await getTranslations('sections.docs'))('description'), alternates: pageAlternates(locale, DOCS) }
}

const styles = stylex.create({
  list: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))',
    gap: 'var(--os-space-2)',
    margin: 0,
    padding: 0,
    listStyleType: 'none',
  },
  item: { display: 'grid', alignContent: 'start', gap: 'var(--os-space-1)', padding: 'var(--os-space-4)' },
  text: { fontSize: 'var(--os-size-ui)' },
})

/** Every page of the docs, by group. */
export default async function DocsPage({ params }: Props) {
  await pageLocale(params)
  const t = await getTranslations()
  return (
    <Stack>
      <PageHeader title={t('sections.docs.title')} description={t('sections.docs.description')} />
      {DOC_GROUPS.map(({ group, paths }) => (
        <Section key={group} title={t(`docs.groups.${group}`)}>
          <ul {...stylex.props(styles.list)}>
            {paths.map((path) => (
              <li key={path} {...stylex.props(shared.tile, shared.linkTile, styles.item)}>
                <Link href={docHref(path)} {...stylex.props(shared.tileLink)}>{t(`docs.pages.${path}.title`)}</Link>
                <span {...stylex.props(shared.muted, styles.text)}>{t(`docs.pages.${path}.description`)}</span>
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </Stack>
  )
}
