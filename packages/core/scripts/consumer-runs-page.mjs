// The /runs page of the consumer app: what agents did, and what a person sends them, answered by Server Actions.
const PERSON = "{ kind: 'person', name: 'Lan Tran' }"
const AGENT = "{ kind: 'agent', name: 'Publish Agent' }"

export const RUNS_FILES = {
  'app/runs/actions.ts': `'use server'
import type { ChatMessage } from '@88os/core'
// Slow, so that a second request would still be on its way when the test counts.
const wait = () => new Promise((resolve) => setTimeout(resolve, 500))
export async function retry(id: string) {
  await wait()
  return \`\${id} cannot run again\`
}
export async function approve() {
  await wait()
}
export async function sendBack(id: string, reason: string) {
  return \`\${id}: \${reason}\`
}
export async function send({ text, files, model, permissions }: ChatMessage) {
  await wait()
  if (text.includes('refuse')) return JSON.stringify({ text, files: files.map((file) => [file.name, file.size]), model, permissions })
}`,
  // A Server Component.
  'app/runs/page.tsx': `import { ApprovalCard, ChatComposer, ResponseRenderer, ReviewTrail, RunTimeline, ToolCall, UsageMeter } from '@88os/core'
import { approve, retry, send, sendBack } from './actions'
const person = ${PERSON} as const
const agent = ${AGENT} as const
export default function Page() {
  return <main>
      <RunTimeline data-case="timeline" live label="Posts for week 52" events={[
        { id: 'e1', at: '14:02', actor: person, state: 'done', title: 'Started the run', detail: 'By hand.' },
        { id: 'e2', at: '14:03', actor: agent, state: 'failed', title: 'Read the calendar', content: <ToolCall data-case="call" call={{ id: 'c1', tool: 'calendar.read_customer_onboarding_and_renewal_pipeline', state: 'failed', input: '{ "week": 52 }', error: 'The calendar is private.', durationMs: 840 }} onRetry={retry} /> },
        { id: 'e3', at: '14:05', actor: agent, state: 'approval', title: 'Publish 12 posts' },
        { id: 'e4', at: '14:06', actor: agent, state: 'approval', title: 'Delete the drafts', content: <ApprovalCard requestId="r1" revision={1} action="Delete the drafts" requestedBy="Publish Agent" permission="Delete files" expires="24 Dec 17:00" /> },
      ]} />
      <ReviewTrail data-case="trail" label="Price list" revisions={[
        { id: 'v1', version: 1, at: '14:08', author: agent, summary: 'First draft', decision: { by: person, at: '14:12', result: 'rejected', reason: 'Two prices have ended.' } },
        { id: 'v2', version: 2, at: '14:15', author: agent, summary: 'Took the prices out' },
      ]} onApprove={approve} onReject={sendBack} />
      <UsageMeter title="Context of this chat" parts={[{ label: 'Files', tokens: 61400 }, { label: 'Messages', tokens: 24900 }]} limit={200000} cost={{ amount: 0.42, currency: 'USD' }} />
      <ResponseRenderer data-case="answer" streaming blocks={[
        { id: 'a', type: 'text', text: 'Three orders have no owner.' },
        { id: 'b', type: 'code', language: 'sql', code: 'SELECT id, customer, owner, renewal_date, contract_state FROM orders WHERE owner IS NULL ORDER BY renewal_date' },
        { id: 'c', type: 'quote', text: 'Every order has one owner.', source: 'Handbook', href: '/forms' },
        { id: 'd', type: 'artifact', name: 'orders.csv', author: 'Publish Agent', version: 1, href: '/forms' },
        { id: 'e', type: 'text', text: 'Next I will ask' },
      ]} />
      <ChatComposer data-case="composer" onSend={send} attach models={[{ value: 'fast', label: 'Fast' }, { value: 'careful', label: 'Careful' }]} permissions={[{ value: 'read', label: 'Read the shared folder' }, { value: 'mail', label: 'Send email' }]} defaultPermissions={['read']} />
  </main>
}`,
}
