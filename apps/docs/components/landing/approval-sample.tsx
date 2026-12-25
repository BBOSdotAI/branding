'use client'

import { ApprovalCard } from '@88os/core'
import { CircleCheck, CircleX } from 'lucide-react'
import { useMessages, useTranslations } from 'next-intl'
import { useState } from 'react'

/** The decision stays in this page: a sample has no server. */
export function ApprovalSample() {
  const t = useTranslations('samples.approval')
  const labels = useMessages().samples.approval.labels
  const [decision, setDecision] = useState<{ status: 'approved' | 'rejected', reason?: string }>()
  const Icon = decision?.status === 'rejected' ? CircleX : CircleCheck
  return (
    <ApprovalCard
      requestId="r12"
      revision={7}
      action={t('action')}
      requestedBy="Publish Agent"
      permission={t('permission')}
      expires={t('expires')}
      icon={<Icon size={20} aria-hidden />}
      labels={labels}
      decidedBy={decision && t('you')}
      onApprove={async () => setDecision({ status: 'approved' })}
      onReject={async (requestId, revision, reason) => setDecision({ status: 'rejected', reason })}
      {...decision}
    >
      <p>{t('content')}</p>
    </ApprovalCard>
  )
}
