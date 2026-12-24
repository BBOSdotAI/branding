import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { classNames } from '../class-names.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'

const pulse = stylex.keyframes({ '50%': { opacity: 0.4 } })

const styles = stylex.create({
  status: {
    boxSizing: 'border-box',
    display: { default: 'inline-flex', '[hidden]': 'none' },
    alignItems: 'center',
    gap: size['--os-space-2'],
    margin: 0,
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-small'],
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 500,
    lineHeight: 1.5,
    whiteSpace: 'nowrap',
    // The dot carries the colour, the text carries the meaning.
    '::before': { boxSizing: 'border-box', content: '""', flex: 'none', width: '8px', height: '8px', borderRadius: '50%' },
  },
})

const dots = stylex.create({
  idle: { '::before': { backgroundColor: color['--os-status-backlog'] } },
  running: {
    '::before': {
      backgroundColor: color['--os-status-progress'],
      animationName: { default: pulse, '@media (prefers-reduced-motion: reduce)': 'none' },
      animationDuration: '1600ms',
      animationTimingFunction: 'ease-in-out',
      animationIterationCount: 'infinite',
    },
  },
  waiting: { '::before': { backgroundColor: color['--os-status-todo'] } },
  approval: { '::before': { backgroundColor: color['--os-status-review'] } },
  done: { '::before': { backgroundColor: color['--os-status-done'] } },
  failed: { '::before': { backgroundColor: color['--os-status-blocked'] } },
  offline: { '::before': { backgroundColor: color['--os-status-backlog'] } },
})

const LABELS = {
  idle: 'Idle',
  running: 'Running',
  waiting: 'Waiting',
  approval: 'Approval required',
  done: 'Done',
  failed: 'Failed',
  offline: 'Offline',
}

export type AgentState = keyof typeof LABELS

export type AgentStatusProps = ComponentProps<'span'> & { state: AgentState }

/** What an agent is doing now, which is not the status of a task. Children replace the English label. */
export function AgentStatus({ state, className, children = LABELS[state], ...props }: AgentStatusProps) {
  return <span {...props} className={classNames(stylex.props(styles.status, dots[state]).className, className)}>{children}</span>
}
