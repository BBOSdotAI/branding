// The /probe page: every component under a theme with a loud value for each token, so that one that does not reach a component shows.
import { tokens } from '../../tokens/generate.mjs'

/** A loud value for every token, so that one that does not reach a component shows. */
export const PROBE = Object.fromEntries(Object.entries(tokens).flatMap(([group, entries]) => Object.keys(entries).map((name, index) => {
  const n = index + 1
  // style: a number without a unit, and 1 turns a whole style on.
  const value = group === 'style' ? '0' : group === 'color' ? `rgb(${n}, 100, 200)`
    : name.startsWith('font-') ? `"probe ${name}", serif`
      : group === 'elevation' ? `0 0 ${n}px rgb(${n}, 100, 200)` : group === 'layer' ? `${n + 40}`
      : name.startsWith('ease') ? 'linear'
        : group === 'motion' ? `${n}s` : name === 'stroke' ? '3px' : name === 'tracking-h1' ? '0.1em' : `${n + 40}px`
  return [`--os-${name}`, value]
})))

/** As the browser gives it back. */
export const CARD_SHADOW = PROBE['--os-shadow-card'].replace(/^0 0 (\S+) (.+)$/, '$2 0px 0px $1 0px')

export const PROBE_FILES = {
  // A theme on one part of the page. The dialog is added inside that part, so it needs a client component.
  'app/probe/page.tsx': `'use client'
import { AgentCard, AgentNode, AppDock, ApprovalCard, ArtifactList, ArtifactRow, Avatar, Button, ButtonLink, Card, ChatComposer, Checkbox, CloudComputerCard, CommandPalette, DenseList, Dialog, EmptyState, Fieldset, Input, KanbanBoard, KpiTile, LineChart, Logo, Menu, ParticleCanvas, Popover, ResponseRenderer, ReviewTrail, RunTimeline, SectionTitle, Skeleton, Switch, Table, Tabs, Tag, TaskCard, TaskProgress, Textarea, toast, Toaster, ToolCall, Tooltip, TopBar, UsageMeter, Workflow, Accordion, Badge, Breadcrumb, ButtonGroup, Combobox, Pagination, Progress, SegmentedControl, Slider } from '@88os/core'
import { useState } from 'react'
import './probe.css'
const actor = { kind: 'agent', name: 'Probe' } as const
export default function Page() {
  const [part, setPart] = useState<HTMLDivElement | null>(null)
  return <>
    <div className="probe" ref={setPart}>
      <Button variant="primary" data-case="inside">Create task</Button>
      <Button data-case="border">Create task</Button>
      <ButtonGroup label="Probe group" data-case="group"><Button>Copy</Button><Button>Move</Button></ButtonGroup>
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
      <ArtifactList data-case="files"><ArtifactRow name="f" author="a" version={1} href="#top" /><ArtifactRow name="g" author="a" version={1} href="#top" /></ArtifactList>
      <ApprovalCard data-case="approval" requestId="r" revision={1} action="Act" requestedBy="b" permission="c" expires="d" container={part} onReject={async () => {}}>x</ApprovalCard>
      <TopBar brand={{ label: '88OS', href: '#top' }} crumbs={[{ label: 'Projects', href: '#projects' }, { label: 'Task OS', href: '#os' }]} />
      <AppDock items={[{ label: 'Home', href: '#top', icon: 'h', current: true }, { label: 'Tasks', href: '#tasks', icon: 't' }]} />
      <Table data-case="table" label="Probe table" columns={[{ key: 'a', header: 'ID' }]} rows={[{ id: '1', cells: { a: 'x' } }]} />
      <DenseList data-case="list" items={[{ href: '#top', title: 'Row' }, { href: '#last', title: 'Last' }]} />
      <KanbanBoard data-case="board" label="Probe board" columns={[{ status: 'todo', cards: [] }]} />
      <LineChart data-case="chart" title="Probe" label="Probe line" points={[{ label: 'a', value: 1 }, { label: 'b', value: 2 }]} />
      <Logo data-case="logo" />
      <SectionTitle data-case="heading" eyebrow="Part" title="Probe title" pattern="radial" />
      <AgentNode data-case="node" name="Probe" state="done" />
      <Workflow data-case="workflow" label="Probe flow" start={{ name: 'a' }} agents={[{ name: 'b' }]} end={{ name: 'c' }} />
      <ParticleCanvas data-case="particles" />
      <Tabs label="Views" tabs={[{ value: 'a', label: 'Board', content: 'x' }, { value: 'b', label: 'List', content: 'y' }]} />
      <Switch label="Probe switch" />
      <Avatar data-case="avatar" name="Probe" />
      <ToolCall data-case="call" defaultOpen call={{ id: 'c', tool: 'probe', state: 'done', input: 'x', durationMs: 1 }} />
      <RunTimeline data-case="run" label="Probe run" events={[{ id: 'e', at: '14:02', actor, state: 'done', title: 'Step' }]} />
      <ReviewTrail data-case="trail" label="Probe trail" revisions={[{ id: 'v', version: 1, at: '14:02', author: actor, summary: 'Draft', decision: { by: actor, at: '14:03', result: 'rejected', reason: 'Long' } }]} />
      <UsageMeter data-case="meter" title="Probe use" parts={[{ label: 'Files', tokens: 1 }]} limit={2} />
      <ResponseRenderer data-case="answer" blocks={[{ id: 'q', type: 'quote', text: 'Quote', source: 'Book' }]} />
      <ChatComposer data-case="composer" container={part} permissions={[{ value: 'a', label: 'Read' }]} onSend={async () => {}} />
      <SegmentedControl data-case="segments" label="Probe view" options={[{ value: 'a', label: 'Board' }, { value: 'b', label: 'List' }]} />
      <Slider data-case="slider" label="Probe size" defaultValue={50} />
      <Progress data-case="upload" label="Probe upload" value={50} />
      <Badge data-case="badge" tone="success">Live</Badge>
      <Breadcrumb data-case="crumbs" items={[{ label: 'Projects', href: '#top' }, { label: 'Task OS' }]} />
      <Pagination data-case="pages" page={1} count={3} onPageChange={() => {}} />
      <Accordion data-case="rows" defaultOpen={['a']} items={[{ id: 'a', title: 'Who', content: 'The admin.' }]} />
      <Combobox container={part} label="Probe owner" defaultValue="a" options={[{ value: 'a', label: 'Lan' }]} />
      <Popover container={part} title="Probe popover" trigger={<Button>Probe filter</Button>} />
      <Menu container={part} trigger={<Button>Probe menu</Button>} groups={[{ items: [{ id: 'a', label: 'Open' }] }]} />
      <Tooltip container={part} text="Probe words" trigger={<Button>Probe hint</Button>} />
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
