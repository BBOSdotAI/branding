// The /approvals page of the consumer app: approval cards answered by Server Actions.
const DRAW = 'viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg>'
const ICON = `<svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block', flex: 'none', boxSizing: 'border-box', maxWidth: '100%' }} ${DRAW}`

const PUBLISH = { action: 'Publish 12 posts to the company page', requestedBy: 'Publish Agent', permission: 'Post to Facebook', expires: '24 Dec 17:00' }
const DECIDED = [
  { name: 'approved', word: 'Approved', action: PUBLISH.action, requestedBy: 'Publish Agent', permission: 'Post to Facebook', expires: '24 Dec 17:00', decidedBy: '@admin · 23 Dec 14:05' },
  { name: 'rejected', word: 'Rejected', action: 'Delete 340 old leads', requestedBy: 'Cleanup Agent', permission: 'Delete CRM records', expires: '23 Dec 18:00', decidedBy: '@admin · 23 Dec 09:40', reason: 'There is no backup yet.' },
  { name: 'expired', word: 'Expired', action: 'Send 80 renewal emails', requestedBy: 'Sales Agent', permission: 'Send email', expires: '22 Dec 17:00' },
]

const decided = (entry) =>
  `<ApprovalCard data-case="${entry.name}" requestId="${entry.name}" revision={1} status="${entry.name}" icon={icon} ${['action', 'requestedBy', 'permission', 'expires', 'decidedBy', 'reason'].filter((key) => entry[key]).map((key) => `${key}="${entry[key]}"`).join(' ')} />`

const asks = Object.entries(PUBLISH).map(([key, value]) => `${key}="${value}"`).join(' ')

export const APPROVAL_FILES = {
  'app/approvals/actions.ts': `'use server'
import { redirect } from 'next/navigation'
// Slow, so that a second request would still be on its way when the test counts.
export async function accept() {
  await new Promise((resolve) => setTimeout(resolve, 500))
}
export async function leave() {
  redirect('/approvals?decided=r3')
}
export async function refuse(requestId: string | number, revision: string | number, reason?: string) {
  return \`Refused \${requestId} at revision \${revision}\${typeof reason === 'string' ? \`: \${reason}\` : ''}\`
}`,
  // A Server Component.
  'app/approvals/page.tsx': `import { ApprovalCard, ArtifactList, ArtifactRow } from '@88os/core'
import { accept, leave, refuse } from './actions'
const icon = ${ICON}
export default function Page() {
  return <main>
      <ApprovalCard data-case="pending" requestId="r1" revision={7} ${asks} onApprove={accept} onReject={refuse}>
        <ArtifactList><ArtifactRow icon={icon} name="Posts for week 52.docx" author="Content Agent" version="3" href="/forms" /></ArtifactList>
      </ApprovalCard>
      ${DECIDED.map(decided).join('\n      ')}
      <ApprovalCard data-case="refused" requestId="r2" revision={3} primary={false} ${asks} onApprove={refuse} onReject={refuse} />
      <ApprovalCard data-case="redirected" requestId="r3" revision={1} primary={false} ${asks} onApprove={leave} />
  </main>
}`,
}
