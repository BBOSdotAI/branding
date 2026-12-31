'use client'

import * as stylex from '@stylexjs/stylex'
import { useId, type ComponentProps } from 'react'
import { ActorName } from '../actor-name.tsx'
import { AgentStatus } from '../agent-status/agent-status.tsx'
import type { Answer } from '../answer.ts'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { DECISION_LABELS, DecisionBar } from '../decision-bar.tsx'
import type { DialogProps } from '../dialog/dialog.tsx'
import type { Revision } from '../run-types.ts'
import { color, size, type } from '../theme/tokens.stylex.ts'
import { useDecision } from '../use-decision.ts'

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
  list: { boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: size['--os-space-2'], margin: 0, padding: 0, listStyleType: 'none' },
  revision: { boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: size['--os-space-2'] },
  facts: { columnGap: size['--os-space-4'], rowGap: size['--os-space-1'], color: color['--os-muted'], fontSize: type['--os-size-ui'] },
  summary: { boxSizing: 'border-box', margin: 0 },
  result: { boxSizing: 'border-box', color: color['--os-text'], fontWeight: 500 },
  // Between two cards: the reason leads from the version sent back to the one that answers it.
  reason: {
    boxSizing: 'border-box',
    display: 'grid',
    gap: size['--os-space-1'],
    marginBlock: 0,
    marginInlineEnd: 0,
    marginInlineStart: size['--os-space-4'],
    paddingBlock: size['--os-space-2'],
    paddingInlineStart: size['--os-space-4'],
    borderInlineStartWidth: size['--os-stroke'],
    borderInlineStartStyle: 'solid',
    borderInlineStartColor: color['--os-border-strong'],
    fontSize: type['--os-size-ui'],
  },
})

const LABELS = {
  ...DECISION_LABELS,
  rejectHint: 'The version goes back to its author with your reason.',
  version: 'Version',
  pending: 'Approval required',
  replaced: 'Replaced before a decision',
  approved: 'Approved',
  rejected: 'Sent back',
  answers: 'Answers the reason for version',
  empty: 'No version yet',
}

export type ReviewTrailProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** Names the list: what was reviewed. */
  label: string
  /** The versions, the oldest first. Only the last one can be decided. */
  revisions: Revision[]
  /** Replace the English words when the project has its own language. */
  labels?: Partial<typeof LABELS>
  /** Where the reject dialog is added, when a theme is set on a part of the page. Pass the ref, not ref.current. */
  container?: DialogProps['container']
  /** Leave both out for a person who may not decide. The server must refuse a version that is not the last. */
  onApprove?(revisionId: string): Answer
  onReject?(revisionId: string, reason: string): Answer
}

/** Give it the document as key when the page switches to another one. */
export function ReviewTrail({ label, revisions, labels, container, onApprove, onReject, className, ...props }: ReviewTrailProps) {
  const text = { ...LABELS, ...labels }
  const id = useId()
  const last = revisions.at(-1)
  const pending = !!last && !last.decision
  const decision = useDecision(id, last?.id ?? '', pending, text.error)
  return (
    <div role="group" aria-label={label} {...props} className={classNames(stylex.props(styles.frame).className, className)}>
      {!last && <p {...stylex.props(cardStyles.muted)}>{text.empty}</p>}
      <ol role="list" {...stylex.props(styles.list)}>
        {revisions.map((revision, index) => {
          const previous = revisions[index - 1]
          const current = revision === last
          const nameId = `${id} ${index}`.replaceAll(' ', '-')
          return (
            <li key={revision.id} {...stylex.props(styles.revision)}>
              <div {...stylex.props(cardStyles.card)}>
                <div {...stylex.props(cardStyles.row, styles.facts)}>
                  <strong id={nameId} {...stylex.props(styles.result)}>{`${text.version} ${revision.version}`}</strong>
                  <ActorName actor={revision.author} />
                  <span>{revision.at}</span>
                </div>
                <p {...stylex.props(styles.summary)}>{revision.summary}</p>
                {previous?.decision?.result === 'rejected' && <p {...stylex.props(cardStyles.muted)}>{`${text.answers} ${previous.version}`}</p>}
                <div {...stylex.props(cardStyles.row, styles.facts)} role={current ? 'status' : undefined}>
                  {revision.decision
                    ? <><strong {...stylex.props(styles.result)}>{text[revision.decision.result]}</strong><ActorName actor={revision.decision.by} /><span>{revision.decision.at}</span></>
                    : current ? <AgentStatus state="approval">{text.pending}</AgentStatus> : text.replaced}
                </div>
                {current && (
                  <DecisionBar decision={decision} revision={revision.id} pending={pending} describedBy={nameId} text={text} container={container} onApprove={onApprove} onReject={onReject} />
                )}
              </div>
              {revision.decision?.reason && (
                <blockquote {...stylex.props(styles.reason)}>
                  <span {...stylex.props(cardStyles.mono, cardStyles.eyebrow)}>{text.reason}</span>
                  {revision.decision.reason}
                </blockquote>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
