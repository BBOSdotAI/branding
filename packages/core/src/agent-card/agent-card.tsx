import * as stylex from '@stylexjs/stylex'
import { isValidElement, type ComponentProps, type ReactNode } from 'react'
import { AgentStatus, type AgentState } from '../agent-status/agent-status.tsx'
import { cardLinkStyles, coverCard } from '../card-link.ts'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { elementOf } from '../element-of.ts'
import { size } from '../theme/tokens.stylex.ts'

// The number of sides is the role of the agent, never its state.
const ROLES = {
  atomic: { label: 'Atomic', points: '12,3 21.5,19.5 2.5,19.5' },
  task: { label: 'Task', points: '20.5,3.5 20.5,20.5 3.5,20.5 3.5,3.5' },
  specialist: { label: 'Specialist', points: '12,2.8 21.5,9.7 17.9,20.9 6.1,20.9 2.5,9.7' },
  workflow: { label: 'Workflow', points: '12,2 20.7,7 20.7,17 12,22 3.3,17 3.3,7' },
  orchestrator: { label: 'Orchestrator', points: '15.8,2.8 21.2,8.2 21.2,15.8 15.8,21.2 8.2,21.2 2.8,15.8 2.8,8.2 8.2,2.8' },
}

export type AgentRole = keyof typeof ROLES

const styles = stylex.create({
  card: { gridTemplateColumns: '24px minmax(0, 1fr)', gap: size['--os-space-4'] },
  shape: { boxSizing: 'border-box', display: 'block', width: '24px', height: '24px' },
  body: { boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: size['--os-space-1'] },
})

export type AgentCardProps = Omit<ComponentProps<'article'>, 'children'> & {
  /** A link, which covers the whole card: <Link href="/agents/7">Research Agent</Link>. Plain text when there is no page to open. */
  name: ReactNode
  /** Draws the polygon. It stays the same when the state changes. */
  agentRole: AgentRole
  state: AgentState
  /** Replace the English labels when the project has its own language. */
  roleLabel?: string
  stateLabel?: string
  titleAs?: 'h2' | 'h3'
}

export function AgentCard({ name, agentRole, state, roleLabel = ROLES[agentRole].label, stateLabel, titleAs: Heading = 'h3', className, ...props }: AgentCardProps) {
  const element = elementOf(name)
  const linked = isValidElement(element)
  return (
    <article {...props} className={classNames(stylex.props(cardStyles.card, linked && cardLinkStyles.card, styles.card).className, className)}>
      <svg {...stylex.props(styles.shape)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" aria-hidden="true">
        <polygon points={ROLES[agentRole].points} />
      </svg>
      <div {...stylex.props(styles.body)}>
        <Heading {...stylex.props(cardStyles.heading)}>{linked ? coverCard(element) : name}</Heading>
        <div {...stylex.props(cardStyles.muted)}>{roleLabel}</div>
        <AgentStatus state={state}>{stateLabel}</AgentStatus>
      </div>
    </article>
  )
}
