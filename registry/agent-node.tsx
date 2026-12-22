import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

const STATES = {
  idle: 'Idle',
  running: 'Running',
  waiting: 'Waiting',
  approval: 'Approval required',
  done: 'Done',
  failed: 'Failed',
  offline: 'Offline',
}

type AgentNodeProps = Omit<ComponentProps<'div'>, 'children'> & {
  name: string
  /** Leave out for a step that is not an agent, such as a trigger. */
  state?: keyof typeof STATES
  /** The small line. It replaces the state in words, so keep the word: "Failed · 2 min ago". */
  detail?: string
  /** <Search className="os-icon" aria-hidden /> */
  icon?: ReactNode
}

/** A workflow diagram is os-fabric > os-flow with os-connector between the nodes: see 88os/components/fabric.html. */
export function AgentNode({ name, state, detail = state && STATES[state], icon, className, ...props }: AgentNodeProps) {
  return (
    <div className={cn('os-node', className)} data-state={state} {...props}>
      {icon}
      <span>{name} {detail && <small>{detail}</small>}</span>
    </div>
  )
}
