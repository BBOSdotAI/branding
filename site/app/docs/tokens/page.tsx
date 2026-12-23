import type { CSSProperties } from 'react'
import { CopyButton } from '@/components/copy-button'
import { docsMetadata, DocsPage, DocsSection } from '@/components/docs/docs-page'
import { readKit } from '@/lib/kit-files'
import { parseTokens, TOKEN_GROUPS } from '@/lib/tokens'

export const metadata = docsMetadata('tokens')

const TYPEFACES = { id: 'typefaces', title: 'Typefaces' }
const VIETNAMESE = 'Trí tuệ vận hành: ắ ằ ẳ ẵ ặ ế ề ể ễ ệ ố ồ ổ ỗ ộ ớ ờ ở ỡ ợ ứ ừ ử ữ ự ỳ ỷ ỹ ỵ đ 0123456789'
const FONTS = [
  { variable: '--os-font-display', family: 'Plus Jakarta Sans', weights: [500, 600, 700] },
  { variable: '--os-font-sans', family: 'Inter', weights: [400, 500, 600] },
  { variable: '--os-font-mono', family: 'IBM Plex Mono', weights: [400] },
]

export default function TokensPage() {
  const tokens = parseTokens(readKit('tokens.css'))
  return (
    <DocsPage slug="tokens" toc={[...TOKEN_GROUPS, TYPEFACES]}>
      {TOKEN_GROUPS.map(({ id, title, matches }) => (
        <DocsSection key={id} id={id} title={title} text={id === 'motion' ? 'Rê chuột lên thẻ, hoặc bấm Copy, để xem chấm chạy trong thời gian đó.' : undefined}>
          <ul className="os-grid list-none p-0">
            {tokens.filter(matches).map(({ name, value, mobile }) => (
              <li key={name} className="group os-card content-between">
                <Sample group={id} name={name} />
                <code className="os-text-ui wrap-anywhere">{name}</code>
                <div className="os-row os-row-between">
                  <span className="os-mono">{mobile ? `${value}, ${mobile} on mobile` : value}</span>
                  <CopyButton text={`var(${name})`} name={name} />
                </div>
              </li>
            ))}
          </ul>
        </DocsSection>
      ))}
      <DocsSection {...TYPEFACES}>
        {FONTS.flatMap(({ variable, family, weights }) => weights.map((weight) => (
          <div key={family + weight} className="os-card">
            <p className="os-mono">{family} {weight}</p>
            <p className="wrap-anywhere" style={{ fontFamily: `var(${variable})`, fontWeight: weight }}>{VIETNAMESE}</p>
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
    'type-size': { className: 'truncate leading-tight', style: { fontSize: value, fontFamily: `var(--os-font-${/h\d$/.test(name) ? 'display' : 'sans'})` }, text: 'Tiến độ' },
    spacing: { className: 'h-4 bg-os-text', style: { width: value } },
    shape: { className: 'size-16 border border-os-text', style: { borderRadius: value } },
    motion: { className: 'size-4 rounded-full bg-os-text transition-transform ease-(--os-ease) group-focus-within:translate-x-30 group-hover:translate-x-30', style: { transitionDuration: value } },
  }
  const { text, ...sample } = samples[group]
  return <div {...sample}>{text}</div>
}
