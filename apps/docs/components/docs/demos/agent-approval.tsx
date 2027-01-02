'use client'

import { ApprovalCard, type ApprovalStatus, Button, SegmentedControl } from '@88os/core'
import { useState } from 'react'

const ANSWERS = [
  { value: 'accept', label: 'Accepts' },
  { value: 'changed', label: 'New version' },
  { value: 'silent', label: 'Offline' },
]
const LETTERS: Record<number, string> = {
  7: 'Hello Lan,\nYour plan ends on 31 December. Renew it this week and the price stays the same.',
  8: 'Hello Lan,\nYour plan ends on 31 December. Renew it this week and the price stays the same.\nReply to this email if you have a question.',
}

export function ApprovalDemo() {
  const [answer, setAnswer] = useState('accept')
  const [request, setRequest] = useState(12)
  const [revision, setRevision] = useState(7)
  const [decision, setDecision] = useState<{ status: ApprovalStatus, reason?: string }>({ status: 'pending' })

  /** Stands for your server, which answers as the switch above the card says. */
  async function decide(status: ApprovalStatus, reason?: string) {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    if (answer === 'silent') throw new Error('offline')
    if (answer === 'changed' && revision === 7) {
      setRevision(8)
      return 'The agent changed the email while you were reading. This is the new version: read it again, then decide.'
    }
    setDecision({ status, reason })
  }

  function startAgain() {
    setRequest(request + 1)
    setRevision(7)
    setDecision({ status: 'pending' })
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)', width: '100%', maxWidth: '560px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--os-space-2)' }}>
        <span style={{ color: 'var(--os-muted)' }}>The server</span>
        <SegmentedControl label="The server" size="sm" options={ANSWERS} value={answer} onValueChange={setAnswer} />
      </div>
      <ApprovalCard
        titleAs="h2"
        requestId={request}
        revision={revision}
        action="Send the renewal email to 80 customers"
        requestedBy="Sales Agent"
        permission="Send email as sales@example.com"
        expires="Today 17:00"
        {...decision}
        decidedBy={decision.status === 'pending' ? undefined : 'You, just now'}
        onApprove={() => decide('approved')}
        onReject={(_request, _revision, reason) => decide('rejected', reason)}
      >
        <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{LETTERS[revision]}</p>
      </ApprovalCard>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--os-space-2)', color: 'var(--os-muted)' }}>
        <span>Example data. Nothing is sent.</span>
        {decision.status !== 'pending' && <Button size="sm" variant="ghost" onClick={startAgain}>Start again</Button>}
      </div>
    </div>
  )
}
