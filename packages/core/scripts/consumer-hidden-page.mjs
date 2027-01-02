// The /hidden page of the consumer app: every component with the hidden attribute.
export const HIDDEN_FILES = {
  'app/hidden/actions.ts': `'use server'
export async function hold() {}`,
  'app/hidden/page.tsx': `import { hold } from './actions'
import { AgentCard, AgentNode, AgentStatus, ApprovalCard, ArtifactList, ArtifactRow, AppDock, Avatar, Button, ButtonLink, Card, ChatComposer, Checkbox, CloudComputerCard, DenseList, EmptyState, Fieldset, Input, KanbanBoard, KpiTile, LineChart, Logo, PageHeader, ParticleCanvas, Pattern, PriorityTag, Radio, ResponseRenderer, Reveal, ReviewTrail, RunTimeline, SectionTitle, Select, Skeleton, StatusBadge, Switch, Table, Tabs, Tag, TaskCard, TaskProgress, ToolCall, TopBar, UsageMeter, Workflow, Accordion, Badge, Breadcrumb, ButtonGroup, Combobox, Pagination, Progress, SegmentedControl, Slider } from '@88os/core'
export default function Page() {
  return <main>
      <Button hidden>Create task</Button>
      <ButtonGroup label="Files" hidden><Button>Copy file</Button></ButtonGroup>
      <Select label="Model" options={[{ value: 'a', label: 'A' }]} hidden />
      <StatusBadge status="done" hidden />
      <Input label="Title" hidden />
      <Checkbox label="Tick" hidden />
      <Radio label="Mine" name="scope" hidden />
      <Fieldset legend="Group" hidden>x</Fieldset>
      <ButtonLink href="#top" hidden>Open</ButtonLink>
      <Card title="Plan" hidden />
      <EmptyState title="Empty" hidden />
      <Skeleton label="Loading" hidden />
      <PriorityTag priority="p1" hidden />
      <KpiTile label="Open" value={1} hidden />
      <TaskCard taskId="TASK-1" priority="p1" due="Today" hidden><a href="#top">Hidden task</a></TaskCard>
      <AgentStatus state="idle" hidden />
      <Tag hidden>Old</Tag>
      <AgentCard name="Hidden agent" agentRole="task" state="idle" hidden />
      <TaskProgress title="Run" done={1} total={2} hidden />
      <CloudComputerCard name="Box" cpu={1} memory={2} storage={3} hidden />
      <ArtifactList hidden />
      <ArtifactRow name="a" author="b" version={1} href="#top" hidden />
      <ApprovalCard requestId="r" revision={1} action="a" requestedBy="b" permission="c" expires="d" hidden />
      <TopBar brand={{ label: '88OS' }} hidden />
      <AppDock items={[]} hidden />
      <Tabs label="Views" tabs={[]} hidden />
      <Table label="Empty" columns={[]} rows={[]} hidden />
      <DenseList items={[]} hidden />
      <KanbanBoard label="Board" columns={[]} hidden />
      <LineChart title="Run" label="No runs" points={[]} hidden />
      <Logo hidden />
      <Pattern name="matrix" hidden />
      <SectionTitle title="Part" hidden />
      <PageHeader title="Head" hidden />
      <AgentNode name="Step" hidden />
      <Workflow label="Flow" start={{ name: 'a' }} agents={[]} end={{ name: 'b' }} hidden />
      <ParticleCanvas hidden />
      <Reveal hidden><p>Held</p></Reveal>
      <Switch label="On" hidden />
      <Avatar name="Lan" hidden />
      <ToolCall call={{ id: 'c', tool: 't', state: 'done', input: 'i', durationMs: null }} hidden />
      <RunTimeline label="Run" events={[]} hidden />
      <ReviewTrail label="Review" revisions={[]} hidden />
      <UsageMeter title="Use" parts={[]} limit={null} hidden />
      <ResponseRenderer blocks={[]} hidden />
      <ChatComposer onSend={hold} hidden />
      <Accordion items={[]} hidden />
      <Badge hidden>New</Badge>
      <Breadcrumb items={[]} hidden />
      <Combobox label="Who" options={[]} hidden />
      <Pagination page={1} count={2} onPageChange={hold} hidden />
      <Progress label="Up" value={1} hidden />
      <SegmentedControl label="View" options={[]} hidden />
      <Slider label="Size" hidden />
  </main>
}`,
}
