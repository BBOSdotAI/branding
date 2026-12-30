import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'
import { shared } from '@/components/shared-styles'
import { media } from '../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  section: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: 'var(--os-space-8)',
    paddingBlock: { default: 'var(--os-space-12)', [media.tablet]: 'var(--os-space-16)' },
    borderTopWidth: 'var(--os-stroke)',
    borderTopStyle: 'solid',
    borderTopColor: 'var(--os-border)',
  },
  // The words on the left, what they are about on the right.
  split: { gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.desktop]: 'minmax(0, 4fr) minmax(0, 7fr)' }, columnGap: 'var(--os-space-16)' },
  head: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', justifyItems: 'start', alignContent: 'start', gap: 'var(--os-space-4)' },
  text: { maxWidth: '65ch' },
  body: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)' },
})

/** wide: the content takes the whole width, under the words. */
export function HomeSection({ title, text, action, wide = false, children }: { title: string, text: string, action?: ReactNode, wide?: boolean, children: ReactNode }) {
  return (
    <section {...stylex.props(styles.section, !wide && styles.split)}>
      <div {...stylex.props(styles.head)}>
        <h2>{title}</h2>
        <p {...stylex.props(shared.muted, styles.text)}>{text}</p>
        {action}
      </div>
      <div {...stylex.props(styles.body)}>{children}</div>
    </section>
  )
}
