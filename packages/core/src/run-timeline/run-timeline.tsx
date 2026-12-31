import * as stylex from '@stylexjs/stylex'
import type { ComponentProps, ReactNode } from 'react'
import { ActorName } from '../actor-name.tsx'
import { AGENT_STATES, stateDots } from '../agent-state-styles.ts'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { hasContent } from '../has-content.ts'
import type { RunEvent } from '../run-types.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  frame: {
    boxSizing: 'border-box',
    display: { default: 'block', '[hidden]': 'none' },
    margin: 0,
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
    overflowWrap: 'anywhere',
  },
  list: { boxSizing: 'border-box', margin: 0, padding: 0, listStyleType: 'none' },
  step: { boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', columnGap: size['--os-space-4'] },
  // The dot of the state, and the line to the next step.
  rail: {
    boxSizing: 'border-box',
    display: 'grid',
    gridTemplateRows: 'auto 1fr',
    justifyItems: 'center',
    '::before': { boxSizing: 'border-box', content: '""', width: '10px', height: '10px', marginBlock: '7px', borderRadius: '50%', forcedColorAdjust: 'none' },
  },
  line: { boxSizing: 'border-box', borderLeftWidth: size['--os-stroke'], borderLeftStyle: 'solid', borderLeftColor: color['--os-border-strong'] },
  body: {
    boxSizing: 'border-box',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: size['--os-space-1'],
    marginBottom: size['--os-space-6'],
  },
  last: { marginBottom: 0 },
  // A step that needs a person stands out more than one that runs.
  boxed: {
    padding: size['--os-space-4'],
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    borderRadius: size['--os-radius'],
    backgroundColor: color['--os-surface'],
  },
  approval: { borderColor: color['--os-accent'] },
  failed: { borderColor: color['--os-danger'] },
  content: { boxSizing: 'border-box', marginTop: size['--os-space-1'] },
  title: { boxSizing: 'border-box', margin: 0, fontWeight: 500 },
  facts: { columnGap: size['--os-space-4'], rowGap: size['--os-space-1'], color: color['--os-muted'], fontSize: type['--os-size-ui'] },
  state: { boxSizing: 'border-box', color: color['--os-text'], fontWeight: 500 },
  stateFailed: { color: color['--os-danger'] },
  detail: { boxSizing: 'border-box', margin: 0, fontSize: type['--os-size-ui'] },
})

const LABELS = { ...AGENT_STATES, empty: 'No steps yet' }

export type RunTimelineProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** Names the list: "Weekly report, run 12". */
  label: string
  /** The steps, the oldest first. content goes under the step, such as a ToolCall or an ApprovalCard. */
  events: (RunEvent & { content?: ReactNode })[]
  /** The run goes on: a screen reader hears new steps and new states. */
  live?: boolean
  /** Replace the English words when the project has its own language. */
  labels?: Partial<typeof LABELS>
}

export function RunTimeline({ label, events, live = false, labels, className, ...props }: RunTimelineProps) {
  const text = { ...LABELS, ...labels }
  return (
    <div role={live ? 'log' : 'group'} aria-label={label} {...props} className={classNames(stylex.props(styles.frame).className, className)}>
      {events.length === 0 && <p {...stylex.props(cardStyles.muted)}>{text.empty}</p>}
      <ol role="list" {...stylex.props(styles.list)}>
        {events.map((event, index) => {
          const last = index === events.length - 1
          // What is under the step has a card of its own.
          const boxed = !hasContent(event.content) && (event.state === 'approval' || event.state === 'failed')
          return (
            <li key={event.id} {...stylex.props(styles.step)}>
              <span aria-hidden {...stylex.props(styles.rail, stateDots[event.state])}>{!last && <span {...stylex.props(styles.line)} />}</span>
              <div {...stylex.props(styles.body, last && styles.last, boxed && styles.boxed, boxed && (event.state === 'approval' ? styles.approval : styles.failed))}>
                <p {...stylex.props(styles.title)}>{event.title}</p>
                <div {...stylex.props(cardStyles.row, styles.facts)}>
                  <span {...stylex.props(styles.state, event.state === 'failed' && styles.stateFailed)}>{text[event.state]}</span>
                  <ActorName actor={event.actor} />
                  <span>{event.at}</span>
                </div>
                {event.detail && <p {...stylex.props(styles.detail)}>{event.detail}</p>}
                {hasContent(event.content) && <div {...stylex.props(styles.content)}>{event.content}</div>}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
