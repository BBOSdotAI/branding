import * as stylex from '@stylexjs/stylex'
import type { ReactNode } from 'react'
import { shared } from '@/components/shared-styles'

const styles = stylex.create({
  header: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)', overflowWrap: 'anywhere' },
  text: { maxWidth: '65ch' },
})

type Props = { above?: ReactNode, title: string, description: string, lang?: string }

export function PageHeader({ above, title, description, lang }: Props) {
  return (
    <header {...stylex.props(styles.header)}>
      {above}
      <h1 lang={lang}>{title}</h1>
      <p lang={lang} {...stylex.props(shared.muted, styles.text)}>{description}</p>
    </header>
  )
}
