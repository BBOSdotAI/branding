// The /probe page: every component under a theme with a loud value for each token, so that one that does not reach a component shows.
import { tokens } from '../../tokens/generate.mjs'

/** A loud value for every token, so that one that does not reach a component shows. */
export const PROBE = Object.fromEntries(Object.entries(tokens).flatMap(([group, entries]) => Object.keys(entries).map((name, index) => {
  const n = index + 1
  const value = group === 'color' ? `rgb(${n}, 100, 200)`
    : name.startsWith('font-') ? `"probe ${name}", serif`
      : group === 'elevation' ? `0 0 ${n}px rgb(${n}, 100, 200)` : group === 'layer' ? `${n + 40}`
      : name.startsWith('ease') ? 'linear'
        : group === 'motion' ? `${n}s` : name === 'stroke' ? '3px' : name === 'tracking-h1' ? '0.1em' : `${n + 40}px`
  return [`--os-${name}`, value]
})))

export const PROBE_FILES = {
  // A theme on one part of the page. The dialog is added inside that part, so it needs a client component.
  'app/probe/page.tsx': `'use client'
import { AgentCard, AgentNode, AppDock, ApprovalCard, ArtifactList, ArtifactRow, Button, ButtonLink, Card, Checkbox, CloudComputerCard, CommandPalette, DenseList, Dialog, EmptyState, Fieldset, Input, KanbanBoard, KpiTile, LineChart, Logo, ParticleCanvas, SectionTitle, Skeleton, Table, Tabs, Tag, TaskCard, TaskProgress, Textarea, toast, Toaster, TopBar, Workflow } from '@88os/core'
import { useState } from 'react'
import './probe.css'
export default function Page() {
  const [part, setPart] = useState<HTMLDivElement | null>(null)
  return <>
    <div className="probe" ref={setPart}>
      <Button variant="primary" data-case="inside">Create task</Button>
      <Button data-case="border">Create task</Button>
      <Input label="Name" hint="Short." name="plain" />
      <Input label="Due" hint="Day first." error="Wrong." name="wrong" />
      <Textarea label="Reason" name="area" />
      <Fieldset legend="Group"><Checkbox label="Tick" name="tick" /></Fieldset>
      <Card title="Plan" description="Why" actions={<ButtonLink href="#top">Open</ButtonLink>}><Skeleton label="Loading" /></Card>
      <EmptyState data-case="state" icon="!" title="Empty" action={<Button>Add</Button>}>None yet.</EmptyState>
      <KpiTile data-case="kpi" label="Open" value="128" />
      <TaskCard data-case="task" taskId="TASK-1" priority="p0" due="Today" overdue="Late"><a href="#top">Task</a></TaskCard>
      <AgentCard data-case="agent" name="Probe" agentRole="task" state="approval" />
      <Tag data-case="tag">Team</Tag><Tag data-case="late" overdue>Late</Tag>
      <TaskProgress data-case="progress" title="Probe run" done={1} total={2} />
      <CloudComputerCard data-case="computer" name="Probe" cpu={50} memory={null} storage={null} />
      <ArtifactList data-case="files"><ArtifactRow name="f" author="a" version={1} href="#top" /></ArtifactList>
      <ApprovalCard data-case="approval" requestId="r" revision={1} action="Act" requestedBy="b" permission="c" expires="d" container={part} onReject={async () => {}}>x</ApprovalCard>
      <TopBar brand={{ label: '88OS', href: '#top' }} crumbs={[{ label: 'Projects', href: '#projects' }, { label: 'Task OS', href: '#os' }]} />
      <AppDock items={[{ label: 'Home', href: '#top', icon: 'h', current: true }, { label: 'Tasks', href: '#tasks', icon: 't' }]} />
      <Table data-case="table" label="Probe table" columns={[{ key: 'a', header: 'ID' }]} rows={[{ id: '1', cells: { a: 'x' } }]} />
      <DenseList data-case="list" items={[{ href: '#top', title: 'Row' }]} />
      <KanbanBoard data-case="board" label="Probe board" columns={[{ status: 'todo', cards: [] }]} />
      <LineChart data-case="chart" title="Probe" label="Probe line" points={[{ label: 'a', value: 1 }, { label: 'b', value: 2 }]} />
      <Logo data-case="logo" />
      <SectionTitle data-case="heading" eyebrow="Part" title="Probe title" pattern="radial" />
      <AgentNode data-case="node" name="Probe" state="done" />
      <Workflow data-case="workflow" label="Probe flow" start={{ name: 'a' }} agents={[{ name: 'b' }]} end={{ name: 'c' }} />
      <ParticleCanvas data-case="particles" />
      <Tabs label="Views" tabs={[{ value: 'a', label: 'Board', content: 'x' }, { value: 'b', label: 'List', content: 'y' }]} />
      <Button onClick={() => toast({ title: 'Probe' })}>Notify</Button>
      {part && <Toaster container={part} />}
      {part && <CommandPalette container={part} hotkey={false} trigger={<Button>Palette</Button>} groups={[{ label: 'Actions', items: [{ id: 'a', label: 'Create task', shortcut: 'C' }] }]} onSelect={() => {}} />}
      {part && <Dialog defaultOpen container={part} title="Reject task" description="Why">Reason</Dialog>}
    </div>
    <Button variant="primary" data-case="outside">Create task</Button>
  </>
}`,
  'app/probe/probe.css': `.probe { ${Object.entries(PROBE).map(([name, value]) => `${name}: ${value}`).join('; ')} }`,
}
