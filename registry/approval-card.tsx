'use client'

import { useId, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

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

type Id = string | number
/**
 * Return the message to show when the server refuses, or nothing when it accepts. Then refresh `status`: the card stays locked until
 * `status` or `revision` changes. A thrown error shows labels.error, but fetch does not throw on 403 or 409.
 */
type Answer = Promise<string | void>

type ApprovalCardProps = Omit<ComponentProps<'article'>, 'children'> & {
  requestId: Id
  /** The version of the request on screen. The server must refuse an old one. */
  revision: Id
  /** These four come from the server, never from text the agent wrote in the browser. */
  action: string
  requestedBy: string
  permission: string
  expires: string
  status?: 'pending' | 'approved' | 'rejected' | 'expired'
  /** "@admin · 23 Dec 14:05" */
  decidedBy?: string
  /** Why it was rejected. */
  reason?: string
  /** What the agent prepared, in full: the text to send, the values to change, the files. It shows above the buttons and belongs to `revision`: leave out onApprove and onReject until it has loaded. */
  children?: ReactNode
  /** False on every card in a list but the selected one. */
  primary?: boolean
  /** Next to the decision: CircleCheck, CircleX or Clock with className="os-icon" and aria-hidden. */
  icon?: ReactNode
  /** Replace these when the project has its own language. */
  labels?: Partial<typeof LABELS>
  // Methods, not arrow types: a handler may then take (requestId: string, revision: number).
  /** Leave both out for a person who may not decide, and in a list of past decisions. */
  onApprove?(requestId: Id, revision: Id): Answer
  onReject?(requestId: Id, revision: Id, reason: string): Answer
}

/** The key keeps the lock, the error and a typed reason with their own request when a panel switches to another one. */
export function ApprovalCard(props: ApprovalCardProps) {
  return <Card key={props.requestId} {...props} />
}

function Card({
  requestId, action, requestedBy, permission, expires, revision, status = 'pending', decidedBy, reason, primary = true, children, icon, labels, onApprove, onReject, className, ...props
}: ApprovalCardProps) {
  const text = { ...LABELS, ...labels }
  const id = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const revisionInDialog = useRef(revision)
  /** answer: undefined while the server is busy, '' when it accepted, or why it refused. */
  const [sent, setSent] = useState<{ revision: Id, decision: 'approve' | 'reject', answer?: string } | null>(null)
  const sending = sent && (sent.answer === undefined || (sent.answer === '' && sent.revision === revision)) ? sent.decision : null

  async function send(decision: 'approve' | 'reject', seen: Id, request: () => Answer | undefined) {
    if (sending) return
    setSent({ revision: seen, decision })
    let answer: string
    try {
      answer = await request() || ''
    } catch {
      answer = text.error
    }
    setSent({ revision: seen, decision, answer })
  }

  function openDialog() {
    if (sending) return
    revisionInDialog.current = revision // the request can change while the person types
    dialog.current?.showModal()
  }

  const reject: ComponentProps<'form'>['onSubmit'] = (event) => {
    event.preventDefault()
    const field = event.currentTarget.elements.namedItem('reason') as HTMLTextAreaElement
    field.value = field.value.trim() // "required" accepts spaces
    if (!event.currentTarget.reportValidity()) return
    dialog.current?.close()
    const seen = revisionInDialog.current
    send('reject', seen, () => onReject?.(requestId, seen, field.value))
  }

  const locked = { 'aria-disabled': sending ? true : undefined, 'aria-describedby': `${id}-action` }

  return (
    <article className={cn('os-card', className)} aria-labelledby={`${id}-action`} {...props}>
      <div className="os-row os-text-ui" role="status">
        {status === 'pending' ? <span className="os-agent-state" data-state="approval">{text.pending}</span> : <>{icon}<strong>{text[status]}</strong></>}
      </div>
      <h3 id={`${id}-action`}>{action}</h3>
      <dl className="os-facts">
        <Fact label={text.requestedBy} value={requestedBy} />
        <Fact label={text.permission} value={permission} />
        <Fact label={text.expires} value={expires} />
        <Fact label={text.decidedBy} value={decidedBy} />
        <Fact label={text.reason} value={reason} />
      </dl>
      {children && <h4 className="os-eyebrow">{text.prepared}</h4>}
      {children}
      {status === 'pending' && (onApprove || onReject) && (
        <>
          {sent?.answer && <p className="os-error" role="alert">{sent.answer}</p>}
          <div className="os-row">
            {onApprove && (
              <button className={cn('os-btn', primary && 'os-btn-primary')} type="button" aria-busy={sending === 'approve' || undefined} {...locked} onClick={() => send('approve', revision, () => onApprove(requestId, revision))}>
                {sending === 'approve' ? text.approving : text.approve}
              </button>
            )}
            {onReject && (
              <button className="os-btn" type="button" aria-busy={sending === 'reject' || undefined} {...locked} onClick={openDialog}>
                {sending === 'reject' ? text.rejecting : text.reject}
              </button>
            )}
          </div>
          <dialog className="os-dialog" ref={dialog} aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`}>{text.rejectTitle}</h2>
            <p className="os-muted">{text.rejectHint}</p>
            <form className="os-stack" onSubmit={reject}>
              <div className="os-field">
                <label className="os-label" htmlFor={`${id}-reason`}>{text.reason}</label>
                <textarea className="os-input" id={`${id}-reason`} name="reason" required />
              </div>
              <div className="os-row">
                <button className="os-btn os-btn-primary" type="submit">{text.rejectTitle}</button>
                <button className="os-btn os-btn-ghost" type="button" onClick={() => dialog.current?.close()}>{text.cancel}</button>
              </div>
            </form>
          </dialog>
        </>
      )}
    </article>
  )
}

function Fact({ label, value }: { label: string, value?: string }) {
  return value ? <><dt>{label}</dt><dd>{value}</dd></> : null
}
