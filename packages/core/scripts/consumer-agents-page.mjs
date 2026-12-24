// The /agents page of the consumer app: the examples of the old kit that are built, the states and the marks.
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

const DRAW = 'viewBox="0 0 24 24" aria-hidden="true"><path d="M13 5h8" /></svg>'
const OLD_ICON = `<svg class="os-icon" ${DRAW}`
const ICON = `<svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block', flex: 'none', boxSizing: 'border-box', maxWidth: '100%' }} ${DRAW}`

const MACHINES = [['Cloud Computer 01', 32, 68, 24], ['Cloud Computer 02', 6, 100, null]]
const FILES = [['Market Intelligence.pdf', 'Research Agent', '1.2'], ['Posts for week 52.docx', 'Content Agent', '3']]

const usage = (label, value) => `<dt>${label}</dt><dd class="os-usage">${value === null ? 'n/a' : `<meter class="os-bar" value="${value}" max="100" aria-label="${label}"></meter><span>${value}%</span>`}</dd>`
const oldMachine = ([name, cpu, memory, storage]) =>
  `<article class="os-card" data-case="computer"><h3 class="os-card-title">${OLD_ICON}${name}</h3><dl class="os-facts">${usage('CPU', cpu)}${usage('Memory', memory)}${usage('Storage', storage)}</dl></article>`
const machine = ([name, cpu, memory, storage]) => `<CloudComputerCard data-case="computer" icon={icon} name="${name}" cpu={${cpu}} memory={${memory}} storage={${storage}} />`
const oldFile = ([name, author, version]) => `<li><a class="os-artifact" href="/forms">${OLD_ICON}<span>${name} <small>${author} · Version ${version}</small></span><span class="os-muted">Open</span></a></li>`
const file = ([name, author, version], index) => `<ArtifactRow icon={icon} name="${name}" author="${author}" version="${version}" href="/forms"${index ? '' : ' render={<Link href="/forms" />}'} />`

/** The markup of kit/components/agents.html and badges.html. */
export const OLD_AGENTS = [
  ...AGENTS.map(oldAgent),
  `<article class="os-card" data-case="failed" aria-labelledby="failed-run"><div class="os-row os-text-ui"><span class="os-agent-state" data-state="failed">Failed</span></div><h3 id="failed-run">${RUN}</h3><p class="os-muted os-text-ui">${BY}</p><p class="os-text-ui">${LOST}</p><div class="os-row"><button class="os-btn" type="button" aria-describedby="failed-run">Try again</button></div></article>`,
  `<div data-case="states">${STATES.map(([state, words]) => `<span class="os-agent-state" data-state="${state}">${words}</span>`).join('')}</div>`,
  `<article class="os-card" data-case="progress"><div class="os-row os-row-between"><h3 class="os-card-title">${OLD_ICON}Competitor report</h3><span class="os-muted os-text-ui">3/5 steps</span></div><progress class="os-bar" value="3" max="5" aria-label="Competitor report"></progress></article>`,
  ...MACHINES.map(oldMachine),
  `<ul class="os-list" data-case="files">${FILES.map(oldFile).join('')}</ul>`,
  '<div data-case="marks"><span class="os-tag">AgentOS</span><span class="os-overdue">Overdue 2 days</span></div>',
].join('')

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
