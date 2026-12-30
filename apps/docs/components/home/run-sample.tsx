'use client'

import { AgentCard, type AgentState, ApprovalCard, TaskProgress, Workflow } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Check, CircleCheck, CircleX, ListChecks, Zap } from 'lucide-react'
import { useMessages, useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { media } from '../../lib/breakpoints.stylex.ts'

const PUBLISHING_MS = 2400

const styles = stylex.create({
  columns: { display: 'grid', gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.desktop]: 'minmax(0, 7fr) minmax(0, 5fr)' }, alignItems: 'start', gap: 'var(--os-space-4)' },
  column: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-4)' },
})

/** A run that waits for the reader. The decision stays in this page: a sample has no server. */
export function RunSample() {
  const t = useTranslations('samples')
  const labels = useMessages().samples.approval.labels
  const [decision, setDecision] = useState<{ status: 'approved' | 'rejected', reason?: string }>()
  const [state, setState] = useState<Extract<AgentState, 'approval' | 'running' | 'done' | 'cancelled'>>('approval')
  const DecisionIcon = decision?.status === 'rejected' ? CircleX : CircleCheck

  useEffect(() => {
    if (state !== 'running') return
    const timer = setTimeout(() => setState('done'), PUBLISHING_MS)
    return () => clearTimeout(timer)
  }, [state])

  return (
    <>
      <Workflow
        label={t('workflow')}
        start={{ name: t('trigger'), detail: t('triggerDetail'), icon: <Zap size={20} aria-hidden /> }}
        agents={[
          { name: 'Research Agent', state: 'done', stateLabel: t('states.done') },
          { name: 'Content Agent', state: 'done', stateLabel: t('states.done') },
          { name: 'Publish Agent', state, stateLabel: t(`states.${state}`) },
        ]}
        end={{ name: t('report'), detail: 'Telegram', icon: <Check size={20} aria-hidden /> }}
      />
      <div {...stylex.props(styles.columns)}>
        <ApprovalCard
          requestId="r12"
          revision={7}
          action={t('approval.action')}
          requestedBy="Publish Agent"
          permission={t('approval.permission')}
          expires={t('approval.expires')}
          icon={<DecisionIcon size={20} aria-hidden />}
          labels={labels}
          decidedBy={decision && t('approval.you')}
          onApprove={async () => { setDecision({ status: 'approved' }); setState('running') }}
          onReject={async (requestId, revision, reason) => { setDecision({ status: 'rejected', reason }); setState('cancelled') }}
          {...decision}
        >
          <p>{t('approval.content')}</p>
        </ApprovalCard>
        <div {...stylex.props(styles.column)}>
          <AgentCard name="Publish Agent" agentRole="specialist" state={state} roleLabel={t('role')} stateLabel={t(`states.${state}`)} />
          <TaskProgress title={t('progress')} done={state === 'done' ? 3 : 2} total={3} unit={t('steps')} icon={<ListChecks size={20} aria-hidden />} />
        </div>
      </div>
    </>
  )
}
