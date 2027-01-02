'use client'

import { Button, Card, Checkbox } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { ArrowUpRight, Check, CircleAlert, Link2, type LucideIcon, Plus, RotateCcw, Search, SquareKanban, Trash2, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { shared } from '@/components/shared-styles'
import { useRowGlide } from '@/lib/use-row-glide'

const styles = stylex.create({
  popup: { gap: 'var(--os-space-2)', width: '100%', maxWidth: '260px', marginInline: 'auto', padding: 'var(--os-space-4)', boxShadow: 'var(--os-shadow-overlay)', fontSize: 'var(--os-size-ui)' },
  list: { gap: 0, padding: 'var(--os-space-1)' },
  menu: { maxWidth: '224px' },
  palette: { maxWidth: '280px' },
  query: { minHeight: '40px', marginBottom: 'var(--os-space-1)', borderBottomWidth: 'var(--os-stroke)', borderBottomStyle: 'solid', borderBottomColor: 'var(--os-border)', borderRadius: 0 },
  icon: { flex: 'none', color: 'var(--os-muted)' },
  end: { marginInlineStart: 'auto', fontSize: 'var(--os-size-small)' },
  danger: { color: 'var(--os-danger)' },
  divider: { height: 'var(--os-stroke)', marginBlock: 'var(--os-space-1)', marginInline: 'var(--os-space-2)', backgroundColor: 'var(--os-border)' },
  choices: { gap: 0 },
  title: { fontSize: 'var(--os-size-body)', fontWeight: 500 },
  dialog: { maxWidth: '340px', padding: '20px' },
  actions: { display: 'flex', justifyContent: 'end', gap: 'var(--os-space-2)', paddingTop: 'var(--os-space-2)' },
  toasts: { display: 'grid', gap: 'var(--os-space-2)' },
  toast: { display: 'grid', gridTemplateColumns: '16px minmax(0, 1fr) 16px', columnGap: '12px', maxWidth: '300px', paddingBlock: '12px' },
  tip: { display: 'grid', justifyItems: 'center', gap: 'var(--os-space-2)' },
  tipText: { paddingBlock: 'var(--os-space-1)', paddingInline: 'var(--os-space-2)', borderRadius: 'var(--os-radius-sm)', backgroundColor: 'var(--os-text)', color: 'var(--os-bg)', fontSize: 'var(--os-size-small)', fontWeight: 500 },
})

function Row({ Icon, children, end, on, danger }: { Icon: LucideIcon, children: ReactNode, end?: string, on?: boolean, danger?: boolean }) {
  return (
    <div data-row data-highlighted={on ? '' : undefined} {...stylex.props(shared.row, danger && styles.danger)}>
      <Icon size={16} aria-hidden {...stylex.props(styles.icon, danger && styles.danger)} />
      {children}
      {end && <span {...stylex.props(shared.muted, styles.end)}>{end}</span>}
    </div>
  )
}

const Rows = ({ children }: { children: ReactNode }) => <div ref={useRowGlide()} {...stylex.props(shared.glide)}>{children}</div>

const Toast = ({ Icon, title, text }: { Icon: LucideIcon, title: string, text: string }) => (
  <Card as="div" data-popup {...stylex.props(styles.popup, styles.toast)}>
    <Icon size={16} aria-hidden style={{ marginTop: 3 }} />
    <div>
      <div {...stylex.props(styles.title)}>{title}</div>
      <div {...stylex.props(shared.muted)}>{text}</div>
    </div>
    <X size={16} aria-hidden {...stylex.props(styles.icon)} />
  </Card>
)

/** What opens over a page holds its focus and its scrolling, so a list cannot have the real one open. It shows these pictures. */
export const OPEN_POPUPS: Record<string, ReactNode> = {
  menu: (
    <Card as="div" {...stylex.props(styles.popup, styles.list, styles.menu)}>
      <Rows>
        <Row Icon={ArrowUpRight} on end="↵">Open run</Row>
        <Row Icon={Link2} end="Ctrl L">Copy link</Row>
        <Row Icon={RotateCcw}>Run again</Row>
        <div {...stylex.props(styles.divider)} />
        <Row Icon={Trash2} danger>Delete run</Row>
      </Rows>
    </Card>
  ),
  'command-palette': (
    <Card as="div" {...stylex.props(styles.popup, styles.list, styles.palette)}>
      <div {...stylex.props(shared.row, shared.muted, styles.query)}><Search size={16} aria-hidden />Type a command</div>
      <Rows>
        <Row Icon={Plus} on end="C">Create task</Row>
        <Row Icon={SquareKanban} end="B">Open the board</Row>
        <Row Icon={ArrowUpRight} end="TASK-031">MCP Sync Server</Row>
      </Rows>
    </Card>
  ),
  popover: (
    <Card as="div" data-popup {...stylex.props(styles.popup, styles.menu, styles.choices)}>
      <span {...stylex.props(styles.title)}>Show runs</span>
      <Checkbox label="Failed" defaultChecked />
      <Checkbox label="Waiting for approval" defaultChecked />
      <Checkbox label="Done" />
    </Card>
  ),
  dialog: (
    <Card as="div" data-popup {...stylex.props(styles.popup, styles.dialog)}>
      <span {...stylex.props(styles.title)}>Reject task</span>
      <span {...stylex.props(shared.muted)}>The task goes back to In Progress, and its owner hears about it.</span>
      <div {...stylex.props(styles.actions)}><Button variant="ghost">Cancel</Button><Button variant="primary">Send back</Button></div>
    </Card>
  ),
  toaster: (
    <div {...stylex.props(styles.toasts)}>
      <Toast Icon={Check} title="Task created" text="TASK-043 is in Backlog." />
      <Toast Icon={CircleAlert} title="Run stopped" text="Its key has expired." />
    </div>
  ),
  tooltip: (
    <div {...stylex.props(styles.tip)}>
      <div data-popup {...stylex.props(styles.tipText)}>Stops after the current step</div>
      <Button iconOnly aria-label="Stop run">×</Button>
    </div>
  ),
}
