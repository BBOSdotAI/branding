'use client'

import { CircleCheck, CircleX } from 'lucide-react'
import { useMessages, useTranslations } from 'next-intl'
import { useState } from 'react'
import { ApprovalCard } from '@/components/88os/approval-card'

/** The decision stays in this page: a sample has no server. */
export function ApprovalSample() {
  const t = useTranslations('samples.approval')
  const [decision, setDecision] = useState<{ status: 'approved' | 'rejected', reason?: string }>()
  const labels = useMessages().samples.approval.labels
  const Icon = decision?.status === 'rejected' ? CircleX : CircleCheck
  return (
    <ApprovalCard
      requestId="r12"
      revision={7}
      action={t('action')}
      requestedBy="Publish Agent"
      permission={t('permission')}
      expires={t('expires')}
      icon={<Icon className="os-icon" aria-hidden />}
      labels={labels}
      decidedBy={decision && t('you')}
      onApprove={async () => setDecision({ status: 'approved' })}
      onReject={async (requestId, revision, reason) => setDecision({ status: 'rejected', reason })}
      {...decision}
    >
      <p className="os-text-ui">{t('content')}</p>
    </ApprovalCard>
  )
}
