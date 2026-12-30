// The buttons of a decision and the dialog that asks for a reason. ApprovalCard and ReviewTrail decide by the same rules.
import * as stylex from '@stylexjs/stylex'
import { useRef, useState, type KeyboardEvent } from 'react'
import type { Answer } from './answer.ts'
import { Button } from './button/button.tsx'
import { cardStyles } from './card-styles.ts'
import type { DialogProps } from './dialog/dialog.tsx'
import { noticeStyles } from './notice-styles.ts'
import { RejectDialog } from './reject-dialog.tsx'
import type { Id, useDecision } from './use-decision.ts'

export const DECISION_LABELS = {
  reason: 'Reason',
  approve: 'Approve',
  approving: 'Approving',
  reject: 'Reject',
  rejecting: 'Rejecting',
  rejectTitle: 'Reject request',
  rejectHint: 'The agent will not do this. It gets your reason.',
  cancel: 'Cancel',
  error: 'Could not send the decision. Check your connection and try again.',
}

type DecisionBarProps<Revision extends Id> = {
  decision: ReturnType<typeof useDecision>
  revision: Revision
  /** Whether it can be decided now. Keep the bar on the page when it cannot: it keeps the typed reason. */
  pending: boolean
  primary?: boolean
  /** The id of what is decided. */
  describedBy: string
  text: typeof DECISION_LABELS
  container?: DialogProps['container']
  onApprove?: (revision: Revision) => Answer
  onReject?: (revision: Revision, reason: string) => Answer
}

export function DecisionBar<Revision extends Id>({ decision: { sending, refusal, send }, revision, pending, primary = true, describedBy, text, container, onApprove, onReject }: DecisionBarProps<Revision>) {
  const [rejecting, setRejecting] = useState(false)
  const seen = useRef(revision) // the request can change while the person types
  const draft = useRef('') // out here: the dialog goes away while the next revision loads
  const locked = { 'aria-disabled': sending ? true : undefined, 'aria-describedby': describedBy }

  // A dialog whose button went away must not come back by itself.
  if (rejecting && !(pending && onReject)) setRejecting(false)

  // A held Enter repeats the click.
  function once(event: KeyboardEvent) {
    if (event.repeat) event.preventDefault()
  }

  function openDialog(open: boolean) {
    if (open && sending) return
    if (open) seen.current = revision
    setRejecting(open)
  }

  if (!pending || !(onApprove || onReject)) return null
  return (
    <>
      {refusal && <div {...stylex.props(noticeStyles.error)} role="alert">{refusal}</div>}
      <div {...stylex.props(cardStyles.row)}>
        {onApprove && (
          <Button
            variant={primary ? 'primary' : 'secondary'}
            loading={sending === 'approve'}
            {...locked}
            onKeyDown={once}
            // The second click of a double click can land on the next request of a queue.
            onClick={(event) => { if (event.detail < 2) send('approve', revision, () => onApprove(revision)) }}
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
              send('reject', revisionSeen, () => onReject(revisionSeen, typed))
            }}
          />
        )}
      </div>
    </>
  )
}
