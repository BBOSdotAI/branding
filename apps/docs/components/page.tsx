import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'
import { shared } from '@/components/shared-styles'
import { media } from '../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  page: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', justifyItems: 'start', gap: 'var(--os-space-8)', paddingBlock: { default: 'var(--os-space-12)', [media.tablet]: 'var(--os-space-16)' } },
})

/** A page without a side column. */
export function Page({ children }: { children: ReactNode }) {
  return <div {...stylex.props(shared.container, styles.page)}>{children}</div>
}
