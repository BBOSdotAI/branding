import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { AgentNode, type AgentNodeProps } from '../agent-node/agent-node.tsx'
import { classNames } from '../class-names.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'

const forced = '@media (forced-colors: active)'
// The width of the diagram decides, not the width of the screen.
const stacked = '@container (max-width: 600px)'
const signal = stylex.keyframes({ from: { strokeDashoffset: '12px' } })

const styles = stylex.create({
  frame: {
    boxSizing: 'border-box',
    display: { default: 'block', '[hidden]': 'none' },
    containerType: 'inline-size',
    width: '100%',
    margin: 0,
    padding: size['--os-space-6'],
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderColor: 'transparent', // forced colours drop the fill and draw this
    borderRadius: size['--os-radius'],
    backgroundColor: color['--os-tile'],
    // A dot grid, a brand pattern and not a colour gradient.
    backgroundImage: `radial-gradient(${color['--os-border']} 1px, transparent 1px)`,
    backgroundSize: `${size['--os-space-6']} ${size['--os-space-6']}`,
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
  flow: {
    boxSizing: 'border-box',
    display: 'grid',
    gridTemplateColumns: { default: 'auto minmax(40px, 1fr) auto minmax(40px, 1fr) auto', [stacked]: 'minmax(0, 1fr)' },
    alignItems: 'center',
    // Takes back the half gap above the first agent and below the last.
    marginBlock: { default: `calc(-1 * ${size['--os-space-2']})`, [stacked]: 0 },
  },
  // Side by side, rows of one height with half a gap on each side: the middle of row i of n is then at (i + 0.5) / n of the lines, whatever the height.
  agents: {
    boxSizing: 'border-box',
    display: 'grid',
    gridAutoRows: { default: '1fr', [stacked]: 'auto' },
    marginBlock: { default: 0, [stacked]: `calc(-1 * ${size['--os-space-2']})` },
    marginInline: 0,
    padding: 0,
    listStyleType: 'none',
  },
  agent: { boxSizing: 'border-box', display: 'grid', paddingBlock: size['--os-space-2'] },
  lines: {
    boxSizing: 'border-box',
    display: 'block',
    maxWidth: '100%',
    width: { default: '100%', [stacked]: 0 },
    // Without a height of 0 the viewBox would make the row taller than the nodes.
    height: 0,
    minHeight: { default: '100%', [stacked]: size['--os-space-6'] },
    marginInline: { default: null, [stacked]: 'auto' },
    borderLeftWidth: { default: null, [stacked]: size['--os-stroke'] },
    borderLeftStyle: { default: null, [stacked]: 'solid' },
    borderLeftColor: { default: null, [stacked]: color['--os-border-strong'] },
    fill: 'none',
    stroke: { default: color['--os-border-strong'], [forced]: 'CanvasText' },
    strokeWidth: '1px',
  },
  path: { boxSizing: 'border-box', vectorEffect: 'non-scaling-stroke' },
  // Work on its way: dashes of no length with round ends are dots.
  running: {
    stroke: { default: color['--os-accent'], [forced]: 'CanvasText' },
    strokeWidth: '3px',
    strokeLinecap: 'round',
    strokeDasharray: '0 12px',
    animationName: { default: signal, '@media (prefers-reduced-motion: reduce)': 'none' },
    animationDuration: '600ms',
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
  },
})

export type WorkflowNode = Pick<AgentNodeProps, 'name' | 'state' | 'stateLabel' | 'detail' | 'icon'>

export type WorkflowProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** Names the diagram. */
  label: string
  /** What sets the flow off. */
  start: WorkflowNode
  /** They work at the same time. The line to a running one moves. */
  agents: WorkflowNode[]
  /** What comes out. */
  end: WorkflowNode
}

/** The height of the middle of each agent in the lines, from 0 to 100. */
const middle = (index: number, count: number) => Math.round((index + 0.5) / count * 10000) / 100

function Lines({ agents, out }: { agents: WorkflowNode[], out?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" {...stylex.props(styles.lines)}>
      {agents.map((agent, index) => {
        const y = middle(index, agents.length)
        const d = y === 50 ? 'M0 50H100' : out ? `M0 ${y}C50 ${y} 50 50 100 50` : `M0 50C50 50 50 ${y} 100 ${y}`
        return <path key={index} d={d} {...stylex.props(styles.path, !out && agent.state === 'running' && styles.running)} />
      })}
    </svg>
  )
}

export function Workflow({ label, start, agents, end, className, ...props }: WorkflowProps) {
  return (
    <div role="group" aria-label={label} {...props} className={classNames(stylex.props(styles.frame).className, className)}>
      <div {...stylex.props(styles.flow)}>
        <AgentNode {...start} />
        <Lines agents={agents} />
        <ul role="list" {...stylex.props(styles.agents)}>
          {agents.map((agent, index) => <li key={index} {...stylex.props(styles.agent)}><AgentNode {...agent} /></li>)}
        </ul>
        <Lines agents={agents} out />
        <AgentNode {...end} />
      </div>
    </div>
  )
}
