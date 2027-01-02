import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { CopyButton } from '@/components/copy-button'
import { shared } from '@/components/shared-styles'
import type { DocPath } from '@/lib/docs-pages'
import { TOKEN_GROUPS } from '@/lib/tokens'

const styles = stylex.create({
  section: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)' },
  list: { margin: 0, padding: 0, listStyleType: 'none' },
  row: {
    display: 'grid',
    gridTemplateColumns: '176px minmax(0, 1fr)',
    alignItems: 'center',
    columnGap: 'var(--os-space-4)',
    paddingBlock: 'var(--os-space-2)',
    borderBottomWidth: 'var(--os-stroke)',
    borderBottomStyle: 'solid',
    borderBottomColor: 'var(--os-border)',
  },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(200px, 100%), 1fr))', gap: 'var(--os-space-8) var(--os-space-6)' },
  wide: { gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))' },
  cell: { display: 'grid', alignContent: 'start', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-1)' },
  words: { display: 'grid', gap: 'var(--os-space-1)', minWidth: 0 },
  line: { display: 'flex', alignItems: 'center', gap: 'var(--os-space-1)' },
  name: { fontFamily: 'var(--os-font-mono)', fontSize: 'var(--os-size-ui)', overflowWrap: 'anywhere' },
  value: { fontFamily: 'var(--os-font-mono)', fontSize: 'var(--os-size-small)', overflowWrap: 'anywhere' },
  bar: { height: '16px', borderRadius: '2px', backgroundColor: 'var(--os-text)', forcedColorAdjust: 'none' },
  square: { width: '96px', height: '96px', marginBottom: 'var(--os-space-2)', borderWidth: 'var(--os-stroke)', borderStyle: 'solid', borderColor: 'var(--os-border-strong)', backgroundColor: 'var(--os-tile)' },
  plate: { width: '100%', height: '128px', marginBottom: 'var(--os-space-4)', borderRadius: 'var(--os-radius)', backgroundColor: 'var(--os-surface)' },
})

const SCALES = {
  'foundations/spacing': { key: 'spacing', prefix: '--os-space-' },
  'foundations/radius': { key: 'radius', prefix: '--os-radius' },
  'foundations/shadows': { key: 'shadows', prefix: '--os-shadow-' },
} as const satisfies Partial<Record<DocPath, { key: string, prefix: string }>>

/** The steps of a scale, drawn from their tokens, on the page that explains them. */
export function FoundationSamples({ path }: { path: DocPath }) {
  const t = useTranslations('docs.samples')
  if (!(path in SCALES)) return null
  const { key, prefix } = SCALES[path as keyof typeof SCALES]
  const tokens = TOKEN_GROUPS.flatMap((group) => group.tokens).filter(({ name }) => name.startsWith(prefix))
  const title = t(`${key}.title`)
  const words = ({ name, value, light }: (typeof tokens)[number]) => (
    <>
      <div {...stylex.props(styles.line)}>
        <code {...stylex.props(styles.name)}>{name}</code>
        <CopyButton text={`var(${name})`} name={name} look="icon" />
      </div>
      {[value, ...(light ? [`data-theme="light": ${light}`] : [])].map((line) => <span key={line} {...stylex.props(shared.muted, styles.value)}>{line}</span>)}
    </>
  )
  return (
    <section {...stylex.props(styles.section)}>
      <h2>{title}</h2>
      <p {...stylex.props(shared.muted)}>{t(`${key}.text`)}</p>
      <ul aria-label={title} {...stylex.props(styles.list, key !== 'spacing' && styles.grid, key === 'shadows' && styles.wide)}>
        {tokens.map(({ name, ...token }) => key === 'spacing'
          ? (
            <li key={name} {...stylex.props(styles.row)}>
              <div {...stylex.props(styles.words)}>{words({ name, ...token })}</div>
              <div {...stylex.props(styles.bar)} style={{ width: `var(${name})` }} />
            </li>
          )
          : (
            <li key={name} {...stylex.props(styles.cell)}>
              <div {...stylex.props(key === 'radius' ? styles.square : styles.plate)} style={key === 'radius' ? { borderRadius: `var(${name})` } : { boxShadow: `var(${name})` }} />
              {words({ name, ...token })}
            </li>
          ))}
      </ul>
    </section>
  )
}
