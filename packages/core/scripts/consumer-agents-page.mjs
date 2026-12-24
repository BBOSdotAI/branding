// The /agents page of the consumer app: the agent card and failed run examples of the old kit, the states and the marks.
const AGENTS = [
  ['atomic', 'Lookup Agent', 'Atomic', 'idle', 'Idle'],
  ['task', 'Publish Agent', 'Task', 'approval', 'Approval required'],
  ['specialist', 'Research Agent', 'Specialist', 'running', 'Running'],
  ['workflow', 'Weekly Report Agent', 'Workflow', 'done', 'Done'],
  ['orchestrator', 'Campaign Agent', 'Orchestrator', 'waiting', 'Waiting'],
]
const STATES = [['idle', 'Idle'], ['running', 'Running'], ['waiting', 'Waiting'], ['approval', 'Approval required'], ['done', 'Done'], ['failed', 'Failed'], ['offline', 'Offline']]
const RUN = 'Create invoices for 6 orders'
const BY = 'Invoice Agent · 4/6 invoices · 23 Dec 13:48'
const LOST = 'The connection to the invoice service was lost. 4 invoices were sent, 2 are not created yet.'

const oldAgent = ([role, name, label, state, words]) =>
  `<article class="os-card os-agent" data-role="${role}" data-case="agent"><div><h3><a href="/forms">${name}</a></h3><p class="os-muted os-text-ui">${label}</p><span class="os-agent-state" data-state="${state}">${words}</span></div></article>`
const agent = ([role, name, , state]) => `<AgentCard data-case="agent" name={<Link href="/forms">${name}</Link>} agentRole="${role}" state="${state}" />`

/** The markup of kit/components/agents.html and badges.html. */
export const OLD_AGENTS = [
  ...AGENTS.map(oldAgent),
  `<article class="os-card" data-case="failed" aria-labelledby="failed-run"><div class="os-row os-text-ui"><span class="os-agent-state" data-state="failed">Failed</span></div><h3 id="failed-run">${RUN}</h3><p class="os-muted os-text-ui">${BY}</p><p class="os-text-ui">${LOST}</p><div class="os-row"><button class="os-btn" type="button" aria-describedby="failed-run">Try again</button></div></article>`,
  `<div data-case="states">${STATES.map(([state, words]) => `<span class="os-agent-state" data-state="${state}">${words}</span>`).join('')}</div>`,
  '<div data-case="marks"><span class="os-tag">AgentOS</span><span class="os-overdue">Overdue 2 days</span></div>',
].join('')

// A Server Component.
export const AGENTS_PAGE = `import { AgentCard, AgentStatus, Button, Card, Tag } from '@88os/core'
import Link from 'next/link'
export default function Page() {
  return <main>
      ${AGENTS.map(agent).join('\n      ')}
      <Card data-case="failed" aria-labelledby="failed-run" status={<AgentStatus state="failed" />} title={<span id="failed-run">${RUN}</span>} description="${BY}" actions={<Button aria-describedby="failed-run">Try again</Button>}>
        <div style={{ boxSizing: 'border-box', fontSize: 'var(--os-size-ui)' }}>${LOST}</div>
      </Card>
      <div data-case="states">${STATES.map(([state]) => `<AgentStatus state="${state}" />`).join('')}</div>
      <div data-case="marks"><Tag>AgentOS</Tag><Tag overdue>Overdue 2 days</Tag></div>
  </main>
}`
