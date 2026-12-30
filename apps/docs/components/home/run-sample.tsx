'use client'

import { type AgentState, ApprovalCard, RunTimeline, ToolCall, UsageMeter, Workflow } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Check, CircleCheck, CircleX, Zap } from 'lucide-react'
import { useLocale, useMessages, useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { media } from '../../lib/breakpoints.stylex.ts'

const PUBLISHING_MS = 2400

const styles = stylex.create({
  columns: { display: 'grid', gridTemplateColumns: { default: 'minmax(0, 1fr)', [media.desktop]: 'minmax(0, 7fr) minmax(0, 5fr)' }, alignItems: 'start', gap: 'var(--os-space-6)' },
})

/** A run that waits for the reader. The decision stays in this page: a sample has no server. */
export function RunSample() {
  const t = useTranslations('samples')
  const locale = useLocale()
  const { approval: { labels }, states, tool, usage } = useMessages().samples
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
        <RunTimeline
          live
          label={t('workflow')}
          labels={states}
          events={[
            {
              id: 'collect', at: '14:02', actor: { kind: 'agent', name: 'Research Agent' }, state: 'done', title: t('timeline.collect'),
              content: <ToolCall labels={{ ...states, ...tool }} call={{ id: 'c1', tool: 'tasks.search', state: 'done', input: '{ "week": 51 }', output: '{ "completed": 42, "in_review": 3 }', durationMs: 1240 }} />,
            },
            { id: 'write', at: '14:03', actor: { kind: 'agent', name: 'Content Agent' }, state: 'done', title: t('timeline.write'), detail: t('approval.content') },
            {
              id: 'publish', at: '14:05', actor: { kind: 'agent', name: 'Publish Agent' }, state, title: t('timeline.publish'),
              content: (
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
                />
              ),
            },
          ]}
        />
        <UsageMeter
          title={usage.title}
          locale={locale}
          labels={usage.labels}
          parts={[{ label: usage.instructions, tokens: 8200 }, { label: usage.files, tokens: 61400 }, { label: usage.messages, tokens: 24900 }]}
          limit={200000}
          cost={{ amount: 0.42, currency: 'USD' }}
        />
      </div>
    </>
  )
}
