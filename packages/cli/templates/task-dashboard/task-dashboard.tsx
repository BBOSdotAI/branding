import { ButtonLink, KpiTile, LineChart, Logo, PriorityTag, StatusBadge, Table, Tag, TopBar } from '@88os/core'
import './task-dashboard.css'

const english = {
  breadcrumb: 'Breadcrumb',
  projects: 'Projects',
  openBoard: 'Open board',
  title: 'System overview',
  period: '14 – 20 Dec · Example data',
  openTasks: 'Open tasks',
  openTasksChange: '+8 vs previous week',
  inReview: 'In review',
  inReviewChange: '+3 vs previous week',
  completion: 'Completion',
  completionChange: '+12% vs previous week',
  blockedTasks: 'Blocked',
  blockedChange: '−2 vs previous week',
  throughput: 'Task throughput',
  throughputSummary: '17 completed on Sunday',
  throughputLabel: 'Completed tasks per day, from 8 on Monday to 17 on Sunday',
  viewData: 'View data',
  day: 'Day',
  completed: 'Completed',
  mon: 'Mon',
  tue: 'Tue',
  wed: 'Wed',
  thu: 'Thu',
  fri: 'Fri',
  sat: 'Sat',
  sun: 'Sun',
  attention: 'Needs attention',
  attentionLabel: 'Tasks that need attention',
  id: 'ID',
  task: 'Title',
  owner: 'Owner',
  status: 'Status',
  priority: 'Priority',
  due: 'Due',
  sync: 'MCP Sync Server',
  tokens: 'Gateway access tokens',
  erd: 'Database ERD',
  telegram: 'Telegram task UX',
  todo: 'To Do',
  progress: 'In Progress',
  review: 'In Review',
  blocked: 'Blocked',
  p0: 'P0 Critical',
  p1: 'P1 High',
  dec20: '20 Dec',
  dec22: '22 Dec',
  dec23: '23 Dec',
  dec24: '24 Dec',
  overdue: 'Overdue 2 days',
}

export type TaskDashboardText = typeof english

// Example data: replace it with your own.
const completed = [['mon', 8], ['tue', 11], ['wed', 10], ['thu', 14], ['fri', 13], ['sat', 6], ['sun', 17]] as const
const tasks = [
  { id: 'TASK-031', title: 'sync', status: 'progress', priority: 'p0', due: 'dec22' },
  { id: 'TASK-036', title: 'tokens', status: 'blocked', priority: 'p1', due: 'dec23' },
  { id: 'TASK-027', title: 'erd', status: 'review', priority: 'p1', due: 'dec20', overdue: true },
  { id: 'TASK-042', title: 'telegram', status: 'todo', priority: 'p1', due: 'dec24' },
] as const

export default function TaskDashboard({ text = english }: { text?: TaskDashboardText }) {
  return (
    <>
      <TopBar
        brand={{ label: <Logo />, href: '#home' }}
        crumbs={[{ label: text.projects, href: '#projects' }, { label: 'Task OS', href: '#task-os' }]}
        crumbsLabel={text.breadcrumb}
      >
        <ButtonLink className="dashboard-action" variant="primary" href="#board">{text.openBoard}</ButtonLink>
      </TopBar>

      <main className="dashboard-page">
        <div className="dashboard-head">
          <h1>{text.title}</h1>
          <p className="dashboard-eyebrow">{text.period}</p>
        </div>

        <div className="dashboard-numbers">
          <KpiTile label={text.openTasks} value={128} change={text.openTasksChange} />
          <KpiTile label={text.inReview} value={21} change={text.inReviewChange} />
          <KpiTile label={text.completion} value="78%" change={text.completionChange} />
          <KpiTile label={text.blockedTasks} value={6} change={text.blockedChange} />
        </div>

        <LineChart
          title={text.throughput}
          summary={text.throughputSummary}
          label={text.throughputLabel}
          points={completed.map(([day, value]) => ({ label: text[day], value }))}
          dataLabel={text.viewData}
          labelHeader={text.day}
          valueHeader={text.completed}
        />

        <section className="dashboard-section">
          <h2 className="dashboard-eyebrow">{text.attention}</h2>
          <Table
            label={text.attentionLabel}
            columns={[
              { key: 'id', header: text.id, mono: true },
              { key: 'title', header: text.task, wrap: true },
              { key: 'owner', header: text.owner },
              { key: 'status', header: text.status },
              { key: 'priority', header: text.priority },
              { key: 'due', header: text.due },
            ]}
            rows={tasks.map((task) => ({
              id: task.id,
              cells: {
                id: task.id,
                title: text[task.title],
                owner: '@member',
                status: <StatusBadge status={task.status}>{text[task.status]}</StatusBadge>,
                priority: <PriorityTag priority={task.priority}>{text[task.priority]}</PriorityTag>,
                due: 'overdue' in task ? <>{text[task.due]} <Tag overdue>{text.overdue}</Tag></> : text[task.due],
              },
            }))}
          />
        </section>
      </main>
    </>
  )
}
