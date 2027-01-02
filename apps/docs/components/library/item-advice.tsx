import * as stylex from '@stylexjs/stylex'
import { Check, X } from 'lucide-react'
import { media } from '../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  pair: { display: 'grid', gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.tablet]: 'repeat(2, minmax(0, 1fr))' }, gap: 'var(--os-space-8)' },
  title: { display: 'flex', alignItems: 'center', gap: 'var(--os-space-2)', margin: 0, paddingBottom: 'var(--os-space-2)', fontSize: 'var(--os-size-body)', fontWeight: 600 },
  icon: { flex: 'none', color: 'var(--os-muted)' },
  list: { margin: 0, padding: 0, listStyleType: 'none', overflowWrap: 'anywhere' },
  line: { paddingBlock: '10px', borderTopWidth: 'var(--os-stroke)', borderTopStyle: 'solid', borderTopColor: 'var(--os-border)', color: 'var(--os-muted)', fontSize: 'var(--os-size-ui)' },
})

export type Texts = Record<string, string> | string[]

/** What fits and what does not, side by side. */
export function Advice({ yes, no, lang }: { yes: { title: string, texts?: Texts }, no: { title: string, texts?: Texts }, lang?: 'en' }) {
  return (
    <div {...stylex.props(styles.pair)}>
      {[{ ...yes, Icon: Check }, { ...no, Icon: X }].map(({ title, texts, Icon }) => texts && (
        <div key={title}>
          <h3 {...stylex.props(styles.title)}><Icon size={16} aria-hidden {...stylex.props(styles.icon)} />{title}</h3>
          <ul lang={lang} {...stylex.props(styles.list)}>
            {Object.entries(texts).map(([key, text]) => <li key={key} {...stylex.props(styles.line)}>{text}</li>)}
          </ul>
        </div>
      ))}
    </div>
  )
}
