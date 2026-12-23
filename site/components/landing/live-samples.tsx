import { Check, Cloud, ListChecks, Zap } from 'lucide-react'
import Link from 'next/link'
import { AgentCard } from '@/components/88os/agent-card'
import { AgentNode } from '@/components/88os/agent-node'
import { CloudComputerCard } from '@/components/88os/cloud-computer-card'
import { KpiTile } from '@/components/88os/kpi-tile'
import { TaskCard } from '@/components/88os/task-card'
import { TaskProgress } from '@/components/88os/task-progress'
import { ApprovalSample } from '@/components/landing/approval-sample'

export function LiveSamples() {
  return (
    <section className="grid gap-8 py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="grid gap-2">
          <h2>One system for people and agents</h2>
          <p className="os-muted max-w-prose">Các component dưới đây chạy thật, lấy thẳng từ kit. Bấm thử Approve hoặc Reject.</p>
        </div>
        <p className="os-eyebrow">Example data</p>
      </div>

      <Workflow />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="grid gap-4">
          <ApprovalSample />
          <TaskProgress title="Competitor report" done={3} total={5} icon={<ListChecks className="os-icon" aria-hidden />} />
        </div>
        <div className="grid gap-4">
          <TaskCard taskId="TASK-031" priority="p0" owner="@member" due="Due 24 Dec" status="progress"><Link href="/components/task-card">MCP Sync Server</Link></TaskCard>
          <AgentCard name={<Link href="/components/agent-card">Research Agent</Link>} agentRole="specialist" state="running" />
        </div>
        <div className="grid gap-4 md:col-span-2 md:grid-cols-2 lg:col-span-1 lg:grid-cols-1">
          <div className="grid grid-cols-2 gap-4">
            <KpiTile label="Open tasks" value={128} change="+8 vs last week" />
            <KpiTile label="In review" value={14} change="−3 vs last week" />
          </div>
          <CloudComputerCard name="Cloud Computer 01" cpu={32} memory={68} storage={45} icon={<Cloud className="os-icon" aria-hidden />} />
        </div>
      </div>
    </section>
  )
}

function Workflow() {
  return (
    <div className="os-fabric">
      <div className="os-flow">
        <AgentNode name="Trigger" detail="New lead" icon={<Zap className="os-icon" aria-hidden />} />
        <svg className="os-connector" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden><path d="M0 50C50 50 50 14 100 14" /><path d="M0 50H100" data-state="running" /><path d="M0 50C50 50 50 86 100 86" /></svg>
        <div className="os-flow-branch">
          <AgentNode name="Research Agent" state="done" />
          <AgentNode name="Content Agent" state="running" />
          <AgentNode name="Publish Agent" state="approval" />
        </div>
        <svg className="os-connector" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden><path d="M0 14C50 14 50 50 100 50" /><path d="M0 50H100" /><path d="M0 86C50 86 50 50 100 50" /></svg>
        <AgentNode name="Report" detail="Telegram" icon={<Check className="os-icon" aria-hidden />} />
      </div>
    </div>
  )
}
