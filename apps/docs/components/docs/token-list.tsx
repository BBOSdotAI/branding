import * as stylex from '@stylexjs/stylex'
import { getTranslations } from 'next-intl/server'
import type { CSSProperties } from 'react'
import { TokenCard } from '@/components/token-card'
import { shared } from '@/components/shared-styles'
import type { DocPath } from '@/lib/docs-pages'
import type { Heading } from '@/lib/docs-text'
import { TOKEN_GROUPS } from '@/lib/tokens'

const VIETNAMESE = 'Trí tuệ vận hành: ắ ằ ẳ ẵ ặ ế ề ể ễ ệ ố ồ ổ ỗ ộ ớ ờ ở ỡ ợ ứ ừ ử ữ ự ỳ ỷ ỹ ỵ đ 0123456789'
const FONTS = [
  { variable: '--os-font-sans', family: 'Inter', weights: [400, 500, 600] },
  { variable: '--os-font-mono', family: 'IBM Plex Mono', weights: [400] },
]

const styles = stylex.create({
  section: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)' },
  list: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(240px, 100%), 1fr))',
    gap: 'var(--os-space-4)',
    margin: 0,
    padding: 0,
    listStyleType: 'none',
  },
  font: { padding: 'var(--os-space-4)', overflowWrap: 'anywhere' },
})

type GroupId = (typeof TOKEN_GROUPS)[number]['id'] | 'typefaces'

/** The groups that stand on the page of the foundation they belong to, too. */
const TOKENS_ON: Partial<Record<DocPath, GroupId[]>> = {
  'foundations/colors': ['color'],
  'foundations/typography': ['type', 'typefaces'],
  'foundations/motion': ['motion'],
  'theming/css-variables': [...TOKEN_GROUPS.map(({ id }) => id), 'typefaces'],
}

/** On the page of one foundation, the group already has its name in the title of the page. */
export async function tokenHeadings(path: DocPath): Promise<Heading[]> {
  const t = await getTranslations('docs.tokens')
  const title = (id: GroupId) => id === 'typefaces' ? t('typefaces') : path === 'theming/css-variables' ? t(`groups.${id}`) : t('here')
  return (TOKENS_ON[path] ?? []).map((id) => ({ id, title: title(id) }))
}

/** The tokens of a page, live, and the typefaces. */
export async function TokenList({ path }: { path: DocPath }) {
  const t = await getTranslations('docs.tokens')
  return (await tokenHeadings(path)).map(({ id, title }) => id === 'typefaces'
    ? (
      <section key={id} {...stylex.props(styles.section)}>
        <h2 id={id}>{title}</h2>
        {FONTS.flatMap(({ variable, family, weights }) => weights.map((weight) => (
          <div key={family + weight} {...stylex.props(shared.tile, styles.font)}>
            <p {...stylex.props(shared.eyebrow)}>{family} {weight}</p>
            <p lang="vi" style={{ fontFamily: `var(${variable})`, fontWeight: weight } as CSSProperties}>{VIETNAMESE}</p>
          </div>
        )))}
      </section>
    )
    : (
      <section key={id} {...stylex.props(styles.section)}>
        <h2 id={id}>{title}</h2>
        {id === 'motion' && <p {...stylex.props(shared.muted)}>{t('motionText')}</p>}
        <ul {...stylex.props(styles.list)}>
          {TOKEN_GROUPS.find((group) => group.id === id)!.tokens.map((token) => <TokenCard key={token.name} {...token} />)}
        </ul>
      </section>
    ))
}
