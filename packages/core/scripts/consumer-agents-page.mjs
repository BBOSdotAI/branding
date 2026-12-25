// The /agents page of the consumer app: the agent components, the states and the marks.
const AGENTS = [
  ['atomic', 'Lookup Agent', 'Atomic', 'idle', 'Idle'],
  ['task', 'Publish Agent', 'Task', 'approval', 'Approval required'],
  ['specialist', 'Research Agent', 'Specialist', 'running', 'Running'],
  ['workflow', 'Weekly Report Agent', 'Workflow', 'done', 'Done'],
  ['orchestrator', 'Campaign Agent', 'Orchestrator', 'waiting', 'Waiting'],
]
const STATES = [['idle', 'Idle'], ['queued', 'Queued'], ['running', 'Running'], ['waiting', 'Waiting'], ['approval', 'Approval required'], ['done', 'Done'], ['failed', 'Failed'], ['cancelled', 'Cancelled'], ['offline', 'Offline']]
const RUN = 'Create invoices for 6 orders'
const BY = 'Invoice Agent · 4/6 invoices · 23 Dec 13:48'
const LOST = 'The connection to the invoice service was lost. 4 invoices were sent, 2 are not created yet.'

const agent = ([role, name, , state]) => `<AgentCard data-case="agent" name={<Link href="/forms">${name}</Link>} agentRole="${role}" state="${state}" />`

const DRAW = 'viewBox="0 0 24 24" aria-hidden="true"><path d="M13 5h8" /></svg>'
const ICON = `<svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block', flex: 'none', boxSizing: 'border-box', maxWidth: '100%' }} ${DRAW}`

const MACHINES = [['Cloud Computer 01', 32, 68, 24], ['Cloud Computer 02', 6, 100, null]]
const FILES = [['Market Intelligence.pdf', 'Research Agent', '1.2'], ['Posts for week 52.docx', 'Content Agent', '3']]

const machine = ([name, cpu, memory, storage]) => `<CloudComputerCard data-case="computer" icon={icon} name="${name}" cpu={${cpu}} memory={${memory}} storage={${storage}} />`
const file = ([name, author, version], index) => `<ArtifactRow icon={icon} name="${name}" author="${author}" version="${version}" href="/forms"${index ? '' : ' render={<Link href="/forms" />}'} />`

// A Server Component.
export const AGENTS_PAGE = `import { AgentCard, AgentStatus, ArtifactList, ArtifactRow, Button, Card, CloudComputerCard, Tag, TaskProgress } from '@88os/core'
import Link from 'next/link'
const icon = ${ICON}
export default function Page() {
  return <main>
      ${AGENTS.map(agent).join('\n      ')}
      <Card data-case="failed" aria-labelledby="failed-run" status={<AgentStatus state="failed" />} title={<span id="failed-run">${RUN}</span>} description="${BY}" actions={<Button aria-describedby="failed-run">Try again</Button>}>
        <div style={{ boxSizing: 'border-box', fontSize: 'var(--os-size-ui)' }}>${LOST}</div>
      </Card>
      <div data-case="states">${STATES.map(([state]) => `<AgentStatus state="${state}" />`).join('')}</div>
      <TaskProgress data-case="progress" icon={icon} title="Competitor report" done={3} total={5} />
      ${MACHINES.map(machine).join('\n      ')}
      <ArtifactList data-case="files">${FILES.map(file).join('')}</ArtifactList>
      <div data-case="marks"><Tag>AgentOS</Tag><Tag overdue>Overdue 2 days</Tag></div>
  </main>
}`
