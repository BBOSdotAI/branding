import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { AGENT_STATES, type AgentState } from './agent-node'

const ROLES = {
  atomic: 'Atomic',
  task: 'Task',
  specialist: 'Specialist',
  workflow: 'Workflow',
  orchestrator: 'Orchestrator',
}

type AgentCardProps = Omit<ComponentProps<'article'>, 'children'> & {
  /** A link, which covers the whole card: <Link href="/agents/7">Research Agent</Link>. Plain text when there is no page to open. */
  name: ReactNode
  /** Draws the polygon. It stays the same when the state changes. */
  agentRole: keyof typeof ROLES
  state: AgentState
  /** Replace the English labels when the project has its own language. */
  roleLabel?: string
  stateLabel?: string
}

/** An agent in a list: lay cards out in <div className="os-grid">. In a diagram use AgentNode. */
export function AgentCard({ name, agentRole, state, roleLabel = ROLES[agentRole], stateLabel = AGENT_STATES[state], className, ...props }: AgentCardProps) {
  return (
    <article className={cn('os-card os-agent', className)} data-role={agentRole} {...props}>
      <div>
        <h3>{name}</h3>
        <p className="os-muted os-text-ui">{roleLabel}</p>
        <span className="os-agent-state" data-state={state}>{stateLabel}</span>
      </div>
    </article>
  )
}
