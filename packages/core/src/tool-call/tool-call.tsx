'use client'

import * as stylex from '@stylexjs/stylex'
import { useId, type ComponentProps } from 'react'
import { AGENT_STATES } from '../agent-state-styles.ts'
import { AgentStatus } from '../agent-status/agent-status.tsx'
import type { Answer } from '../answer.ts'
import { Button } from '../button/button.tsx'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { CodeBox } from '../code-box.tsx'
import { noticeStyles } from '../notice-styles.ts'
import type { ToolCallData } from '../run-types.ts'
import { color, motion, size, type } from '../theme/tokens.stylex.ts'
import { useRequest } from '../use-request.ts'
import { duration } from './duration.ts'

const still = '@media (prefers-reduced-motion: reduce)'

const styles = stylex.create({
  call: { gap: 0, padding: 0, fontSize: type['--os-size-ui'] },
  // The content opens over its own height where the browser can, and at once where it cannot.
  details: {
    interpolateSize: 'allow-keywords',
    '::details-content': {
      height: { default: 0, ':is([open])': 'auto' },
      overflow: 'clip',
      transitionProperty: 'height, content-visibility',
      transitionBehavior: 'allow-discrete',
      transitionDuration: { default: motion['--os-duration-base'], [still]: '0s' },
      transitionTimingFunction: motion['--os-ease-out'],
    },
  },
  summary: {
    boxSizing: 'border-box',
    display: 'flex', // the arrow of the browser goes away with it
    alignItems: 'center',
    gap: size['--os-space-4'],
    paddingBlock: size['--os-space-2'],
    paddingInline: size['--os-space-4'],
    borderRadius: size['--os-radius'],
    cursor: 'pointer',
    minHeight: { default: null, '@media (pointer: coarse)': size['--os-touch'] },
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-accent']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
  },
  line: {
    boxSizing: 'border-box',
    display: 'flex',
    flex: 1,
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: size['--os-space-4'],
    minWidth: 0,
  },
  arrow: {
    boxSizing: 'border-box',
    display: 'block',
    flex: 'none',
    width: '16px',
    height: '16px',
    color: color['--os-muted'],
    rotate: { default: null, [stylex.when.ancestor('[open]')]: '180deg' },
    transitionProperty: 'rotate',
    transitionDuration: { default: motion['--os-duration-base'], [still]: '0s' },
    transitionTimingFunction: motion['--os-ease-out'],
  },
  tool: { boxSizing: 'border-box', flex: '1 1 auto', minWidth: 0, maxWidth: '100%', fontFamily: type['--os-font-mono'] },
  body: {
    boxSizing: 'border-box',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: size['--os-space-2'],
    paddingBottom: size['--os-space-4'],
    paddingInline: size['--os-space-4'],
  },
  failure: { justifyItems: 'start' },
})

const LABELS = {
  ...AGENT_STATES,
  input: 'Input',
  output: 'Output',
  noOutput: 'No output',
  unknown: 'n/a',
  retry: 'Try again',
  retrying: 'Trying again',
  error: 'Could not send the request. Check your connection and try again.',
}

const ENDED = new Set(['done', 'failed', 'cancelled'])

export type ToolCallProps = Omit<ComponentProps<'div'>, 'children'> & {
  call: ToolCallData
  /** Shows what went in and came out from the start. */
  defaultOpen?: boolean
  /** Runs a failed or cancelled call again. Return the message to show when the server refuses. */
  onRetry?(id: string): Answer
  /** Replace the English words when the project has its own language. */
  labels?: Partial<typeof LABELS>
}

/** The key: the refusal of one call does not stay when another takes its place. */
export function ToolCall(props: ToolCallProps) {
  return <Call key={props.call.id} {...props} />
}

function Call({ call, defaultOpen, onRetry, labels, className, ...props }: ToolCallProps) {
  const text = { ...LABELS, ...labels }
  const nameId = useId()
  const { sending, refusal, send } = useRequest(text.error)
  const time = call.durationMs === null ? ENDED.has(call.state) && text.unknown : duration(call.durationMs)
  const canRetry = onRetry && (call.state === 'failed' || call.state === 'cancelled')
  return (
    <div role="group" aria-labelledby={nameId} {...props} className={classNames(stylex.props(cardStyles.card, styles.call).className, className)}>
      <details open={defaultOpen} {...stylex.props(styles.details, stylex.defaultMarker())}>
        <summary {...stylex.props(styles.summary)}>
          <span {...stylex.props(styles.line)}>
            <span id={nameId} {...stylex.props(styles.tool)}>{call.tool}</span>
            <AgentStatus state={call.state}>{text[call.state]}</AgentStatus>
            {time && <span {...stylex.props(cardStyles.mono)}>{time}</span>}
          </span>
          <svg {...stylex.props(styles.arrow)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        </summary>
        <div {...stylex.props(styles.body)}>
          <div {...stylex.props(cardStyles.mono, cardStyles.eyebrow)}>{text.input}</div>
          <CodeBox wrap label={`${call.tool}: ${text.input}`}>{call.input}</CodeBox>
          <div {...stylex.props(cardStyles.mono, cardStyles.eyebrow)}>{text.output}</div>
          {call.output ? <CodeBox wrap label={`${call.tool}: ${text.output}`}>{call.output}</CodeBox> : <p {...stylex.props(cardStyles.muted)}>{text.noOutput}</p>}
        </div>
      </details>
      {(call.error || canRetry) && (
        <div {...stylex.props(styles.body, styles.failure)}>
          {call.error && <p {...stylex.props(noticeStyles.error)}>{call.error}</p>}
          {refusal && <p {...stylex.props(noticeStyles.error)} role="alert">{refusal}</p>}
          {canRetry && (
            <Button loading={sending} aria-describedby={nameId} onClick={() => send(() => onRetry(call.id))}>{sending ? text.retrying : text.retry}</Button>
          )}
        </div>
      )}
    </div>
  )
}
