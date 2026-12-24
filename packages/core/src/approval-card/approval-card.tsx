'use client'

import * as stylex from '@stylexjs/stylex'
import { useId, useRef, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react'
import { AgentStatus } from '../agent-status/agent-status.tsx'
import { Button } from '../button/button.tsx'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import type { DialogProps } from '../dialog/dialog.tsx'
import { factsStyles } from '../facts-styles.ts'
import { hasContent } from '../has-content.ts'
import { color, type } from '../theme/tokens.stylex.ts'
import { RejectDialog } from './reject-dialog.tsx'
import { useDecision, type Answer, type Id } from './use-decision.ts'

const styles = stylex.create({
  state: { fontSize: type['--os-size-ui'] },
  word: { boxSizing: 'border-box' },
  error: { boxSizing: 'border-box', margin: 0, color: color['--os-priority-p0'], fontSize: type['--os-size-ui'] },
})

const LABELS = {
  pending: 'Approval required',
  approved: 'Approved',
  rejected: 'Rejected',
  expired: 'Expired',
  requestedBy: 'Requested by',
  permission: 'Permission',
  expires: 'Expires',
  decidedBy: 'Decided by',
  reason: 'Reason',
  prepared: 'What the agent prepared',
  approve: 'Approve',
  approving: 'Approving',
  reject: 'Reject',
  rejecting: 'Rejecting',
  rejectTitle: 'Reject request',
  rejectHint: 'The agent will not do this. It gets your reason.',
  cancel: 'Cancel',
  error: 'Could not send the decision. Check your connection and try again.',
}

export type ApprovalStatus = 'pending' | 'approved' | 'rejected' | 'expired'

export type ApprovalCardProps = Omit<ComponentProps<'article'>, 'children'> & {
  requestId: Id
  /** The version of the request on screen. The server must refuse an old one. */
  revision: Id
  /** These four come from the server, never from text the agent wrote in the browser. */
  action: string
  requestedBy: string
  permission: string
  expires: string
  status?: ApprovalStatus
  /** "@admin · 23 Dec 14:05" */
  decidedBy?: string
  /** Why it was rejected. */
  reason?: string
  /** What the agent prepared, in full. It belongs to "revision": leave out onApprove and onReject until it has loaded. */
  children?: ReactNode
  /** False on every card in a list but the selected one. */
  primary?: boolean
  /** Next to the decision: an svg with its own size, hidden from screen readers. */
  icon?: ReactNode
  /** Replace the English words when the project has its own language. */
  labels?: Partial<typeof LABELS>
  titleAs?: 'h2' | 'h3'
  /** Where the reject dialog is added, when a theme is set on a part of the page. Pass the ref, not ref.current. */
  container?: DialogProps['container']
  // Methods, not arrow types: a handler may then take (requestId: string, revision: number).
  /** Leave both out for a person who may not decide, and in a list of past decisions. */
  onApprove?(requestId: Id, revision: Id): Answer
  onReject?(requestId: Id, revision: Id, reason: string): Answer
}

/** The lock stays out here, by requestId. The key gives each request its own dialog and typed reason. */
export function ApprovalCard(props: ApprovalCardProps) {
  const pending = (props.status ?? 'pending') === 'pending'
  const decision = useDecision(props.requestId, props.revision, pending, props.labels?.error ?? LABELS.error)
  return <Request key={props.requestId} {...props} decision={decision} />
}

function Request({
  requestId, revision, action, requestedBy, permission, expires, status = 'pending', decidedBy, reason, primary = true, children, icon, labels,
  titleAs: Heading = 'h3', container, onApprove, onReject, className, decision: { sending, refusal, send }, ...props
}: ApprovalCardProps & { decision: ReturnType<typeof useDecision> }) {
  const text = { ...LABELS, ...labels }
  const actionId = `${useId()}-action`
  const [rejecting, setRejecting] = useState(false)
  const seen = useRef(revision) // the request can change while the person types
  const draft = useRef('') // out here: the dialog goes away while the next revision loads
  const Subheading = Heading === 'h2' ? 'h3' : 'h4'
  const facts = [[text.requestedBy, requestedBy], [text.permission, permission], [text.expires, expires], [text.decidedBy, decidedBy], [text.reason, reason]]
  const locked = { 'aria-disabled': sending ? true : undefined, 'aria-describedby': actionId }

  // A dialog whose button went away must not come back by itself.
  if (rejecting && !(status === 'pending' && onReject)) setRejecting(false)

  // A held Enter repeats the click.
  function once(event: KeyboardEvent) {
    if (event.repeat) event.preventDefault()
  }

  function openDialog(open: boolean) {
    if (open && sending) return
    if (open) seen.current = revision
    setRejecting(open)
  }

  return (
    <article aria-labelledby={actionId} {...props} className={classNames(stylex.props(cardStyles.card).className, className)}>
      <div {...stylex.props(cardStyles.row, styles.state)} role="status">
        {status === 'pending' ? <AgentStatus state="approval">{text.pending}</AgentStatus> : <>{icon}<strong {...stylex.props(styles.word)}>{text[status]}</strong></>}
      </div>
      <Heading {...stylex.props(cardStyles.heading)} id={actionId}>{action}</Heading>
      <dl {...stylex.props(factsStyles.list)}>
        {facts.map(([label, value]) => value && [
          <dt key={`t ${label}`} {...stylex.props(factsStyles.term)}>{label}</dt>,
          <dd key={`v ${label}`} {...stylex.props(factsStyles.value)}>{value}</dd>,
        ])}
      </dl>
      {hasContent(children) && <Subheading {...stylex.props(cardStyles.mono, cardStyles.eyebrow)}>{text.prepared}</Subheading>}
      {children}
      {status === 'pending' && (onApprove || onReject) && (
        <>
          {refusal && <div {...stylex.props(styles.error)} role="alert">{refusal}</div>}
          <div {...stylex.props(cardStyles.row)}>
            {onApprove && (
              <Button
                variant={primary ? 'primary' : 'secondary'}
                loading={sending === 'approve'}
                {...locked}
                onKeyDown={once}
                // The second click of a double click can land on the next request of a queue.
                onClick={(event) => { if (event.detail < 2) send('approve', revision, () => onApprove(requestId, revision)) }}
              >
                {sending === 'approve' ? text.approving : text.approve}
              </Button>
            )}
            {onReject && (
              <RejectDialog
                text={text}
                draft={draft}
                container={container}
                open={rejecting}
                onOpenChange={openDialog}
                trigger={<Button loading={sending === 'reject'} {...locked}>{sending === 'reject' ? text.rejecting : text.reject}</Button>}
                onReason={(typed) => {
                  setRejecting(false)
                  const revisionSeen = seen.current
                  send('reject', revisionSeen, () => onReject(requestId, revisionSeen, typed))
                }}
              />
            )}
          </div>
        </>
      )}
    </article>
  )
}
