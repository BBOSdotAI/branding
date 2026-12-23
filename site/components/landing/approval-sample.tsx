'use client'

import { CircleCheck, CircleX } from 'lucide-react'
import { useState } from 'react'
import { ApprovalCard } from '@/components/88os/approval-card'

/** The decision stays in this page: a sample has no server. */
export function ApprovalSample() {
  const [decision, setDecision] = useState<{ status: 'approved' | 'rejected', reason?: string }>()
  const Icon = decision?.status === 'rejected' ? CircleX : CircleCheck
  return (
    <ApprovalCard
      requestId="r12"
      revision={7}
      action="Publish 12 posts to the company page"
      requestedBy="Publish Agent"
      permission="Post to Facebook"
      expires="24/12 17:00"
      icon={<Icon className="os-icon" aria-hidden />}
      decidedBy={decision && 'You'}
      onApprove={async () => setDecision({ status: 'approved' })}
      onReject={async (requestId, revision, reason) => setDecision({ status: 'rejected', reason })}
      {...decision}
    />
  )
}
