import { Card, Switch } from '@88os/core'
import * as stylex from '@stylexjs/stylex'

const styles = stylex.create({
  card: { gap: 0, width: '100%', maxWidth: '304px', paddingBlock: 'var(--os-space-2)' },
  row: { justifyContent: 'space-between', flexDirection: 'row-reverse', minHeight: '48px' },
})

export function SwitchTile() {
  return (
    <Card as="div" data-parts {...stylex.props(styles.card)}>
      <Switch label="Email updates" defaultChecked {...stylex.props(styles.row)} />
      <Switch label="Weekly report" defaultChecked {...stylex.props(styles.row)} />
      <Switch label="Sounds" {...stylex.props(styles.row)} />
    </Card>
  )
}
