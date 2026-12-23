import { getTranslations } from 'next-intl/server'
import type { CSSProperties } from 'react'
import { CopyButton } from '@/components/copy-button'
import { docsMetadata, DocsPage, DocsSection } from '@/components/docs/docs-page'
import { pageLocale } from '@/i18n/page-locale'
import { readKit } from '@/lib/kit-files'
import { parseTokens, TOKEN_GROUPS } from '@/lib/tokens'

const VIETNAMESE = 'Trí tuệ vận hành: ắ ằ ẳ ẵ ặ ế ề ể ễ ệ ố ồ ổ ỗ ộ ớ ờ ở ỡ ợ ứ ừ ử ữ ự ỳ ỷ ỹ ỵ đ 0123456789'
const FONTS = [
  { variable: '--os-font-display', family: 'Plus Jakarta Sans', weights: [500, 600, 700] },
  { variable: '--os-font-sans', family: 'Inter', weights: [400, 500, 600] },
  { variable: '--os-font-mono', family: 'IBM Plex Mono', weights: [400] },
]

export const generateMetadata = async ({ params }: PageProps<'/[locale]/docs/tokens'>) => docsMetadata(await pageLocale(params), 'tokens')

export default async function TokensPage({ params }: PageProps<'/[locale]/docs/tokens'>) {
  await pageLocale(params)
  const t = await getTranslations('docs.tokens')
  const tokens = parseTokens(readKit('tokens.css'))
  const groups = TOKEN_GROUPS.map(({ id, matches }) => ({ id, title: t(`groups.${id}`), matches }))
  const typefaces = { id: 'typefaces', title: t('typefaces') }
  return (
    <DocsPage slug="tokens" toc={[...groups, typefaces]}>
      {groups.map(({ id, title, matches }) => (
        <DocsSection key={id} id={id} title={title} text={id === 'motion' ? t('motionText') : undefined}>
          <ul className="os-grid list-none p-0">
            {tokens.filter(matches).map(({ name, value, mobile }) => (
              <li key={name} className="group os-card content-between">
                <Sample group={id} name={name} />
                <code className="os-text-ui wrap-anywhere">{name}</code>
                <div className="os-row os-row-between">
                  <span className="os-mono">{mobile ? t('onMobile', { value, mobile }) : value}</span>
                  <CopyButton text={`var(${name})`} name={name} />
                </div>
              </li>
            ))}
          </ul>
        </DocsSection>
      ))}
      <DocsSection {...typefaces}>
        {FONTS.flatMap(({ variable, family, weights }) => weights.map((weight) => (
          <div key={family + weight} className="os-card">
            <p className="os-mono">{family} {weight}</p>
            <p lang="vi" className="wrap-anywhere" style={{ fontFamily: `var(${variable})`, fontWeight: weight }}>{VIETNAMESE}</p>
          </div>
        )))}
      </DocsSection>
    </DocsPage>
  )
}

function Sample({ group, name }: { group: string, name: string }) {
  const value = `var(${name})`
  const samples: Record<string, { className: string, style: CSSProperties, text?: string }> = {
    color: { className: 'h-16 rounded-sm border border-os-border', style: { background: value } },
    'type-size': { className: 'truncate leading-tight', style: { fontSize: value, fontFamily: `var(--os-font-${/h\d$/.test(name) ? 'display' : 'sans'})` }, text: 'Motion' },
    spacing: { className: 'h-4 bg-os-text', style: { width: value } },
    shape: { className: 'size-16 border border-os-text', style: { borderRadius: value } },
    motion: { className: 'size-4 rounded-full bg-os-text transition-transform ease-(--os-ease) group-focus-within:translate-x-30 group-hover:translate-x-30', style: { transitionDuration: value } },
  }
  const { text, ...sample } = samples[group]
  return <div {...sample}>{text}</div>
}
