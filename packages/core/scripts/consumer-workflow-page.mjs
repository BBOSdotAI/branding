// The /workflow page next to the two examples of kit/components/fabric.html.
const ICONS = {
  search: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  bolt: '<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
}
// [name, state, the second line, icon]
const NODES = [
  ['Research Agent', 'running', 'Running', 'search'], ['Content Agent', 'idle', 'Idle'], ['Review Agent', 'done', 'Done', 'check'],
  ['Publish Agent', 'failed', 'Failed'], ['Intake Agent', 'waiting', 'Waiting'], ['Access Agent', 'approval', 'Approval required', 'lock'], ['Alert Agent', 'offline', 'Offline'],
]
const START = ['Trigger', '', 'New lead', 'bolt']
const AGENTS = [['Research Agent', 'done', 'Done'], ['Content Agent', 'running', 'Running'], ['Publish Agent', 'idle', 'Idle']]
const END = ['Report', '', 'Telegram', 'check']

const oldIcon = (name) => name ? `<svg class="os-icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>` : ''
const oldNode = ([name, state, second, icon]) => `<div class="os-node"${state ? ` data-state="${state}"` : ''}>${oldIcon(icon)}<span>${name} <small>${second}</small></span></div>`
const connector = (paths, running) => `<svg class="os-connector" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${paths.map((d, index) => `<path d="${d}"${index === running ? ' data-state="running"' : ''}/>`).join('')}</svg>`

export const OLD_WORKFLOW = `<div class="os-row" data-case="nodes">${NODES.map(oldNode).join('')}</div>
<div class="os-fabric" data-case="flow"><div class="os-flow">${oldNode(START)}
  ${connector(['M0 50C50 50 50 14 100 14', 'M0 50H100', 'M0 50C50 50 50 86 100 86'], 1)}
  <div class="os-flow-branch">${AGENTS.map(oldNode).join('')}</div>
  ${connector(['M0 14C50 14 50 50 100 50', 'M0 50H100', 'M0 86C50 86 50 50 100 50'])}${oldNode(END)}</div></div>`

const icon = (name) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">${ICONS[name].replaceAll('/>', ' />')}</svg>`
// A state says its own word; a step has only its detail.
const props = ([name, state, second, iconName]) => `name: '${name}', ${state ? `state: '${state}'` : `detail: '${second}'`}${iconName ? `, icon: ${icon(iconName)}` : ''}`
const flow = (name, label, agents) => `<Workflow data-case="${name}" label="${label}" start={{ ${props(START)} }} agents={[${agents.map((agent) => `{ ${props(agent)} }`).join(', ')}]} end={{ ${props(END)} }} />`
const SIX = [...AGENTS, ['An agent with a long name that has to go onto a second line', 'approval'], ['Alert Agent', 'offline'], ['Intake Agent', 'waiting']]

// A Server Component.
export const WORKFLOW_FILES = {
  'app/workflow/page.tsx': `import { AgentNode, Workflow } from '@88os/core'
export default function Page() {
  return <main><div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 16 }}>
      <div data-case="nodes" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
        ${NODES.map((node) => `<AgentNode {...{ ${props(node)} }} />`).join('\n        ')}
      </div>
      ${flow('flow', 'Lead intake', AGENTS)}
      {/* Too narrow for the long name, too wide to stack. */}
      <div data-scaffold style={{ width: 700, maxWidth: '100%' }}>
        ${flow('long', 'Six agents', SIX)}
      </div>
      <div data-scaffold style={{ width: 400, maxWidth: '100%' }}>
        ${flow('column', 'In a column', AGENTS)}
      </div>
  </div></main>
}`,
}
