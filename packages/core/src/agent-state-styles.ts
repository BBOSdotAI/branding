// The states of an agent: their English words and the colour of their dot, the ::before of AgentStatus and AgentNode.
import * as stylex from '@stylexjs/stylex'
import { color, motion } from './theme/tokens.stylex.ts'

export const AGENT_STATES = {
  idle: 'Idle',
  queued: 'Queued',
  running: 'Running',
  waiting: 'Waiting',
  approval: 'Approval required',
  done: 'Done',
  failed: 'Failed',
  cancelled: 'Cancelled',
  offline: 'Offline',
}

export type AgentState = keyof typeof AGENT_STATES

const pulse = stylex.keyframes({ '50%': { opacity: 0.4 } })

export const stateDots = stylex.create({
  idle: { '::before': { backgroundColor: color['--os-status-backlog'] } },
  queued: { '::before': { backgroundColor: color['--os-status-todo'] } },
  running: {
    '::before': {
      backgroundColor: color['--os-status-progress'],
      animationName: { default: pulse, '@media (prefers-reduced-motion: reduce)': 'none' },
      animationDuration: motion['--os-duration-loop'],
      animationTimingFunction: 'ease-in-out',
      animationIterationCount: 'infinite',
    },
  },
  waiting: { '::before': { backgroundColor: color['--os-status-todo'] } },
  approval: { '::before': { backgroundColor: color['--os-status-review'] } },
  done: { '::before': { backgroundColor: color['--os-status-done'] } },
  failed: { '::before': { backgroundColor: color['--os-status-blocked'] } },
  cancelled: { '::before': { backgroundColor: color['--os-status-backlog'] } },
  offline: { '::before': { backgroundColor: color['--os-status-backlog'] } },
})
