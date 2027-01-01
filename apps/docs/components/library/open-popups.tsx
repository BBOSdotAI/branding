import { Button, Card, Checkbox } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Check, Search } from 'lucide-react'
import type { ReactNode } from 'react'
import { shared } from '@/components/shared-styles'

const styles = stylex.create({
  popup: { gap: 'var(--os-space-2)', width: '260px', marginInline: 'auto', padding: 'var(--os-space-4)', boxShadow: 'var(--os-shadow-overlay)', fontSize: 'var(--os-size-ui)' },
  list: { gap: 0, padding: 'var(--os-space-1)' },
  menu: { width: '208px' },
  row: { justifyContent: 'space-between' },
  on: { backgroundColor: 'var(--os-surface-raised)' },
  danger: { color: 'var(--os-danger)' },
  title: { fontSize: 'var(--os-size-body)', fontWeight: 500 },
  end: { display: 'flex', justifyContent: 'end', gap: 'var(--os-space-2)', paddingTop: 'var(--os-space-2)' },
  toast: { display: 'flex', alignItems: 'center' },
  tip: { display: 'grid', justifyItems: 'center', gap: 'var(--os-space-2)' },
  tipText: { width: 'auto', paddingBlock: 'var(--os-space-1)', paddingInline: '12px', borderRadius: 'var(--os-radius-sm)' },
})

function Row({ children, end, look }: { children: ReactNode, end?: string, look?: stylex.StyleXStyles }) {
  return <div {...stylex.props(shared.row, styles.row, look)}><span>{children}</span>{end && <span {...stylex.props(shared.muted)}>{end}</span>}</div>
}

/** What opens over a page holds its focus and its scrolling, so a list cannot have the real one open. It shows these pictures. */
export const OPEN_POPUPS: Record<string, ReactNode> = {
  menu: (
    <Card as="div" {...stylex.props(styles.popup, styles.list, styles.menu)}>
      <Row look={styles.on}>Open run</Row>
      <Row>Copy link</Row>
      <Row>Run again</Row>
      <Row look={styles.danger}>Delete run</Row>
    </Card>
  ),
  'command-palette': (
    <Card as="div" {...stylex.props(styles.popup, styles.list)}>
      <div {...stylex.props(shared.row, shared.muted)}><Search size={16} aria-hidden />Type a command</div>
      <Row look={styles.on} end="C">Create task</Row>
      <Row end="B">Open the board</Row>
      <Row end="TASK-031">MCP Sync Server</Row>
    </Card>
  ),
  popover: (
    <Card as="div" {...stylex.props(styles.popup, styles.menu)}>
      <span {...stylex.props(styles.title)}>Show runs</span>
      <Checkbox label="Failed" defaultChecked />
      <Checkbox label="Waiting for approval" defaultChecked />
      <Checkbox label="Done" />
    </Card>
  ),
  dialog: (
    <Card as="div" {...stylex.props(styles.popup)}>
      <span {...stylex.props(styles.title)}>Reject task</span>
      <span {...stylex.props(shared.muted)}>The task goes back to In Progress.</span>
      <div {...stylex.props(styles.end)}><Button variant="ghost">Cancel</Button><Button variant="primary">Send back</Button></div>
    </Card>
  ),
  toaster: (
    <Card as="div" {...stylex.props(styles.popup, styles.toast)}>
      <Check size={16} aria-hidden />
      <div>
        <div {...stylex.props(styles.title)}>Task created</div>
        <div {...stylex.props(shared.muted)}>TASK-043 is in Backlog.</div>
      </div>
    </Card>
  ),
  tooltip: (
    <div {...stylex.props(styles.tip)}>
      <Card as="div" {...stylex.props(styles.popup, styles.tipText)}>Stops after the current step</Card>
      <Button iconOnly aria-label="Stop run">×</Button>
    </div>
  ),
}
