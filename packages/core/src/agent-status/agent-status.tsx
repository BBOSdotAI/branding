import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { AGENT_STATES, stateDots, type AgentState } from '../agent-state-styles.ts'
import { classNames } from '../class-names.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'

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

export type { AgentState }

export type AgentStatusProps = ComponentProps<'span'> & { state: AgentState }

/** What an agent or one of its runs is doing, which is not the status of a task. Children replace the English label. */
export function AgentStatus({ state, className, children = AGENT_STATES[state], ...props }: AgentStatusProps) {
  return <span {...props} className={classNames(stylex.props(styles.status, stateDots[state]).className, className)}>{children}</span>
}
