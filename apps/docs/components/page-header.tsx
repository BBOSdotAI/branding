import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'
import { shared } from '@/components/shared-styles'

const styles = stylex.create({
  header: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)', overflowWrap: 'anywhere' },
  text: { maxWidth: '65ch' },
})

export function PageHeader({ eyebrow, title, description }: { eyebrow?: ReactNode, title: string, description: string }) {
  return (
    <header {...stylex.props(styles.header)}>
      {eyebrow && <p {...stylex.props(shared.eyebrow)}>{eyebrow}</p>}
      <h1>{title}</h1>
      <p {...stylex.props(shared.muted, styles.text)}>{description}</p>
    </header>
  )
}
