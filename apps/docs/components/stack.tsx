import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'

const styles = stylex.create({
  stack: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-12)' },
  section: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)' },
})

/** The parts of a page beside the side column. */
export function Stack({ children }: { children: ReactNode }) {
  return <div {...stylex.props(styles.stack)}>{children}</div>
}

/** id: of the heading, for a link to it. */
export function Section({ id, title, children }: { id?: string, title: string, children: ReactNode }) {
  return <section {...stylex.props(styles.section)}><h2 id={id}>{title}</h2>{children}</section>
}
