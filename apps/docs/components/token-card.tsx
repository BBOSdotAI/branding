import * as stylex from '@stylexjs/stylex'
import type { CSSProperties } from 'react'
import { CopyButton } from '@/components/copy-button'
import { shared } from '@/components/shared-styles'

const styles = stylex.create({
  card: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    alignContent: 'start',
    gap: 'var(--os-space-2)',
    padding: 'var(--os-space-4)',
    overflow: 'hidden',
    overflowWrap: 'anywhere',
  },
  line: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--os-space-2)' },
  name: { fontFamily: 'var(--os-font-mono)', fontSize: 'var(--os-size-ui)' },
  value: { fontFamily: 'var(--os-font-mono)', fontSize: 'var(--os-size-small)' },
  color: { width: '100%', height: '64px', borderWidth: 'var(--os-stroke)', borderStyle: 'solid', borderColor: 'var(--os-border)', borderRadius: 'var(--os-radius-sm)' },
  text: { lineHeight: 1.2, whiteSpace: 'nowrap' },
  space: { height: '16px', backgroundColor: 'var(--os-text)' },
  shadow: { width: '64px', height: '64px', margin: 'var(--os-space-4)', borderRadius: 'var(--os-radius)', backgroundColor: 'var(--os-surface)' },
  box: { width: '64px', height: '64px', borderWidth: 'var(--os-stroke)', borderStyle: 'solid', borderColor: 'var(--os-text)' },
})

/** What the token does, drawn with the token itself. A token without a picture has none. */
function Sample({ name }: { name: string }) {
  const value = `var(${name})`
  if (/^--os-(black|bg|surface|tile|selected|text|muted|border|accent|on-accent|status|priority|danger|ring|field|mark|track)/.test(name)) return <div {...stylex.props(styles.color)} style={{ background: value }} />
  if (name.startsWith('--os-font-')) return <div {...stylex.props(styles.text)} style={{ fontFamily: value }}>Motion</div>
  if (name.startsWith('--os-size-')) return <div {...stylex.props(styles.text)} style={{ fontSize: value }}>Motion</div>
  if (name.startsWith('--os-space-')) return <div {...stylex.props(styles.space)} style={{ width: value }} />
  if (name.startsWith('--os-radius')) return <div {...stylex.props(styles.box)} style={{ borderRadius: value }} />
  if (name.startsWith('--os-shadow-')) return <div {...stylex.props(styles.shadow)} style={{ boxShadow: value }} />
  if (/^--os-(duration|ease)/.test(name)) {
    const transition: CSSProperties = name.startsWith('--os-ease') ? { transitionTimingFunction: value } : { transitionDuration: value }
    return <div className="token-dot" style={transition} />
  }
  return null
}

export function TokenCard({ name, value, light, media }: { name: string, value: string, light?: string, media: string[] }) {
  return (
    <li className="token" {...stylex.props(shared.tile, styles.card)}>
      <Sample name={name} />
      <div {...stylex.props(styles.line)}>
        <code {...stylex.props(styles.name)}>{name}</code>
        <CopyButton text={`var(${name})`} name={name} look="icon" />
      </div>
      {[value, ...(light ? [`data-theme="light": ${light}`] : []), ...media].map((line) => <span key={line} {...stylex.props(shared.muted, styles.value)}>{line}</span>)}
    </li>
  )
}
