import * as stylex from '@stylexjs/stylex'
import { shared } from '@/components/shared-styles'

const styles = stylex.create({
  header: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)', overflowWrap: 'anywhere' },
  text: { maxWidth: '65ch' },
})

export function PageHeader({ title, description, lang }: { title: string, description: string, lang?: string }) {
  return (
    <header {...stylex.props(styles.header)}>
      <h1 lang={lang}>{title}</h1>
      <p lang={lang} {...stylex.props(shared.muted, styles.text)}>{description}</p>
    </header>
  )
}
