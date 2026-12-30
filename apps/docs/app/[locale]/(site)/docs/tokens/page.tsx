import * as stylex from '@stylexjs/stylex'
import { getTranslations } from 'next-intl/server'
import type { CSSProperties } from 'react'
import { PageHeader } from '@/components/page-header'
import { TokenCard } from '@/components/token-card'
import { shared } from '@/components/shared-styles'
import { pageLocale } from '@/i18n/page-locale'
import { docsMetadata } from '@/lib/docs-metadata'
import { TEMPORARY, TOKEN_GROUPS } from '@/lib/tokens'

const VIETNAMESE = 'Trí tuệ vận hành: ắ ằ ẳ ẵ ặ ế ề ể ễ ệ ố ồ ổ ỗ ộ ớ ờ ở ỡ ợ ứ ừ ử ữ ự ỳ ỷ ỹ ỵ đ 0123456789'
const FONTS = [
  { variable: '--os-font-display', family: 'Plus Jakarta Sans', weights: [500, 600, 700] },
  { variable: '--os-font-sans', family: 'Inter', weights: [400, 500, 600] },
  { variable: '--os-font-mono', family: 'IBM Plex Mono', weights: [400] },
]

export const generateMetadata = async ({ params }: PageProps<'/[locale]/docs/tokens'>) => docsMetadata(await pageLocale(params), 'tokens')

const styles = stylex.create({
  content: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-12)' },
  section: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)' },
  list: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(240px, 100%), 1fr))',
    gap: 'var(--os-space-4)',
    margin: 0,
    padding: 0,
    listStyleType: 'none',
  },
  font: {
    padding: 'var(--os-space-4)',
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: 'var(--os-border)',
    borderRadius: 'var(--os-radius)',
    overflowWrap: 'anywhere',
  },
})

export default async function TokensPage({ params }: PageProps<'/[locale]/docs/tokens'>) {
  await pageLocale(params)
  const t = await getTranslations('docs')
  return (
    <div {...stylex.props(styles.content)}>
      <PageHeader title={t('pages.tokens.title')} description={t('pages.tokens.description')} />
      {TEMPORARY && <p>{t('tokens.temporary')}</p>}
      {TOKEN_GROUPS.map(({ id, tokens }) => (
        <section key={id} {...stylex.props(styles.section)}>
          <h2>{t(`tokens.groups.${id}`)}</h2>
          {id === 'motion' && <p {...stylex.props(shared.muted)}>{t('tokens.motionText')}</p>}
          <ul {...stylex.props(styles.list)}>
            {tokens.map((token) => <TokenCard key={token.name} {...token} />)}
          </ul>
        </section>
      ))}
      <section {...stylex.props(styles.section)}>
        <h2>{t('tokens.typefaces')}</h2>
        {FONTS.flatMap(({ variable, family, weights }) => weights.map((weight) => (
          <div key={family + weight} {...stylex.props(styles.font)}>
            <p {...stylex.props(shared.eyebrow)}>{family} {weight}</p>
            <p lang="vi" style={{ fontFamily: `var(${variable})`, fontWeight: weight } as CSSProperties}>{VIETNAMESE}</p>
          </div>
        )))}
      </section>
    </div>
  )
}
