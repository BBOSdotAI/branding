import { AgentCard, CloudComputerCard, KpiTile, Reveal, TaskCard, TaskProgress, Workflow } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Check, Cloud, ListChecks, Zap } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { ApprovalSample } from '@/components/landing/approval-sample'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import { media } from '../../lib/breakpoints.stylex.ts'

const styles = stylex.create({
  section: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 'var(--os-space-8)', paddingBlock: 'var(--os-space-16)' },
  head: { display: 'flex', flexWrap: 'wrap', alignItems: 'end', justifyContent: 'space-between', gap: 'var(--os-space-4)' },
  intro: { display: 'grid', gap: 'var(--os-space-2)', maxWidth: '65ch' },
  columns: {
    display: 'grid',
    gridTemplateColumns: {
      default: 'minmax(0, 1fr)',
      '@media (min-width: 768px)': 'repeat(2, minmax(0, 1fr))',
      [media.desktop]: 'repeat(3, minmax(0, 1fr))',
    },
    gap: 'var(--os-space-4)',
  },
  column: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', alignContent: 'start', gap: 'var(--os-space-4)' },
  tiles: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(128px, 100%), 1fr))', gap: 'var(--os-space-4)' },
})

export function LiveSamples() {
  const t = useTranslations('samples')
  return (
    <section {...stylex.props(styles.section)}>
      <div {...stylex.props(styles.head)}>
        <div {...stylex.props(styles.intro)}>
          <h2>{t('title')}</h2>
          <p {...stylex.props(shared.muted)}>{t('text')}</p>
        </div>
        <p {...stylex.props(shared.eyebrow)}>{t('exampleData')}</p>
      </div>

      <Workflow
        label={t('workflow')}
        start={{ name: t('trigger'), detail: t('triggerDetail'), icon: <Zap size={20} aria-hidden /> }}
        agents={[
          { name: 'Research Agent', state: 'done', stateLabel: t('states.done') },
          { name: 'Content Agent', state: 'running', stateLabel: t('states.running') },
          { name: 'Publish Agent', state: 'approval', stateLabel: t('states.approval') },
        ]}
        end={{ name: t('report'), detail: 'Telegram', icon: <Check size={20} aria-hidden /> }}
      />

      <Reveal {...stylex.props(styles.columns)}>
        <div {...stylex.props(styles.column)}>
          <ApprovalSample />
          <TaskProgress title={t('progress')} done={3} total={5} unit={t('steps')} icon={<ListChecks size={20} aria-hidden />} />
        </div>
        <div {...stylex.props(styles.column)}>
          <TaskCard taskId="TASK-031" priority="p0" owner="@member" due={t('taskDue')} status="progress" priorityLabel={t('priority')} statusLabel={t('status')}><Link href="/library/component/task-card">MCP Sync Server</Link></TaskCard>
          <AgentCard name={<Link href="/library/component/agent-card">Research Agent</Link>} agentRole="specialist" state="running" roleLabel={t('role')} stateLabel={t('states.running')} />
        </div>
        <div {...stylex.props(styles.column)}>
          <div {...stylex.props(styles.tiles)}>
            <KpiTile label={t('openTasks')} value={128} change={t('openTasksChange')} />
            <KpiTile label={t('inReview')} value={14} change={t('inReviewChange')} />
          </div>
          <CloudComputerCard name="Cloud Computer 01" cpu={32} memory={68} storage={45} labels={{ memory: t('memory'), storage: t('storage') }} icon={<Cloud size={20} aria-hidden />} />
        </div>
      </Reveal>
    </section>
  )
}
