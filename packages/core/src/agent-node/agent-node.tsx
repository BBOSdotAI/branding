import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { AGENT_STATES, stateDots, type AgentState } from '../agent-state-styles.ts'
import { classNames } from '../class-names.ts'
import { hasContent } from '../has-content.ts'
import { color, elevation, size, type } from '../theme/tokens.stylex.ts'

const forced = '@media (forced-colors: active)'

const styles = stylex.create({
  node: {
    boxSizing: 'border-box',
    display: { default: 'flex', '[hidden]': 'none' },
    alignItems: 'center',
    gap: size['--os-space-4'],
    minWidth: '160px',
    minHeight: '56px',
    margin: 0,
    paddingBlock: size['--os-space-2'],
    paddingInline: size['--os-space-4'],
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the shadow and draw this
    borderRadius: size['--os-radius'],
    backgroundColor: color['--os-surface'],
    boxShadow: elevation['--os-shadow-card'],
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-ui'],
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 500,
    lineHeight: 1.4,
  },
  running: { borderColor: color['--os-accent'] },
  // The dot comes before the words in the markup and after them on screen.
  dot: {
    '::before': {
      boxSizing: 'border-box',
      content: '""',
      order: 1,
      flex: 'none',
      width: '8px',
      height: '8px',
      marginLeft: 'auto',
      borderRadius: '50%',
      // Forced colours take the background away, so a border draws the dot.
      borderWidth: { default: null, [forced]: '4px' },
      borderStyle: { default: null, [forced]: 'solid' },
    },
  },
  icon: { boxSizing: 'border-box', display: 'flex', flex: 'none' },
  words: { boxSizing: 'border-box', minWidth: 0, overflowWrap: 'break-word' },
  second: { boxSizing: 'border-box', display: 'block', margin: 0, color: color['--os-muted'], fontSize: type['--os-size-small'], fontWeight: 400 },
})

export type AgentNodeProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** The agent or the step. */
  name: ReactNode
  /** A coloured dot, and its word on the second line. A step without a state has no dot. */
  state?: AgentState
  /** Replaces the English word of the state when the project has its own language. */
  stateLabel?: string
  /** On the second line, before the state: "New lead". */
  detail?: ReactNode
  /** An svg with its own size, 20px as a rule. */
  icon?: ReactNode
}

export function AgentNode({ name, state, stateLabel, detail, icon, className, ...props }: AgentNodeProps) {
  const word = state && (stateLabel ?? AGENT_STATES[state])
  return (
    <div {...props} className={classNames(stylex.props(styles.node, state && styles.dot, state && stateDots[state], state === 'running' && styles.running).className, className)}>
      {hasContent(icon) && <span {...stylex.props(styles.icon)}>{icon}</span>}
      <span {...stylex.props(styles.words)}>
        {name}
        {(hasContent(detail) || word) && <> <small {...stylex.props(styles.second)}>{detail}{hasContent(detail) && word && ' · '}{word}</small></>}
      </span>
    </div>
  )
}
