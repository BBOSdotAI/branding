'use client'

import { ApprovalCard, ArtifactList, ArtifactRow, ButtonLink, DenseList, Logo, TopBar } from '@88os/core'
import './agent-approval.css'

const english = {
  breadcrumb: 'Breadcrumb',
  agents: 'Agents',
  title: 'Approvals',
  count: '3 waiting · Example data',
  selected: 'Selected request',
  action: 'Publish 12 posts to the company page',
  requestedBy: 'Publish Agent',
  permission: 'Post to Facebook',
  expires: '24 Dec 17:00',
  posts: 'Posts for week 52.docx',
  contentAgent: 'Content Agent',
  covers: 'Cover images.zip',
  designAgent: 'Design Agent',
  version: 'Version',
  open: 'Open',
  waiting: 'Waiting',
  leads: 'Delete 340 old leads',
  leadsNote: 'Cleanup Agent · Expires 23 Dec 18:00',
  postsNote: 'Publish Agent · Expires 24 Dec 17:00',
  emails: 'Send 80 renewal emails',
  emailsNote: 'Sales Agent · Expires 26 Dec 09:00',
  decided: 'Decided',
  report: 'Post the weekly report to Telegram',
  reportNote: 'Approved by @admin · 23 Dec 14:05',
  prices: 'Change the price of 3 plans',
  pricesNote: 'Rejected by @admin · 23 Dec 09:40',
  restart: 'Restart Cloud Computer 02',
  restartNote: 'Expired · 22 Dec 17:00',
  refused: 'Could not send the decision. Check your connection and try again.',
  /** The words of ApprovalCard. */
  card: {
    pending: 'Approval required',
    approved: 'Approved',
    rejected: 'Rejected',
    expired: 'Expired',
    requestedBy: 'Requested by',
    permission: 'Permission',
    expires: 'Expires',
    decidedBy: 'Decided by',
    reason: 'Reason',
    prepared: 'What the agent prepared',
    approve: 'Approve',
    approving: 'Approving',
    reject: 'Reject',
    rejecting: 'Rejecting',
    rejectTitle: 'Reject request',
    rejectHint: 'The agent will not do this. It gets your reason.',
    cancel: 'Cancel',
    error: 'Could not reach the server. Check your connection and try again.',
  },
}

export type AgentApprovalText = typeof english

/**
 * Connect: send the decision to your server. It refuses an old revision, an expired or decided request and a person who may not decide.
 * Return the message to show when it refuses, or nothing when it accepts. `fetch` does not throw on 401 or 500: check `response.ok`.
 */
async function decide(answer: { requestId: string, revision: number, decision: 'approve' | 'reject', reason?: string }, text: AgentApprovalText): Promise<string | void> {
  return text.refused
}

// Icons from Lucide, ISC license: https://lucide.dev/license
const fileIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
    <path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />
  </svg>
)

export default function AgentApproval({ text = english }: { text?: AgentApprovalText }) {
  async function send(answer: Parameters<typeof decide>[0]) {
    const refusal = await decide(answer, text)
    if (!refusal) location.reload() // the server now shows the decision
    return refusal
  }

  return (
    <>
      <TopBar
        brand={{ label: <Logo />, href: '#home' }}
        crumbs={[{ label: text.agents, href: '#agents' }, { label: text.title, href: '#approvals' }]}
        crumbsLabel={text.breadcrumb}
      >
        <ButtonLink variant="ghost" href="#account">@admin</ButtonLink>
      </TopBar>

      <main className="approval-page">
        <div className="approval-head">
          <h1>{text.title}</h1>
          <p className="approval-eyebrow">{text.count}</p>
        </div>

        {/* The selected request comes first, so that on a phone it is above the list. */}
        <div className="approval-columns">
          <section className="approval-stack">
            <h2 className="approval-eyebrow">{text.selected}</h2>
            {/* The action, the permission and the expiry come from the server, never from text the agent wrote in the browser. */}
            <ApprovalCard
              requestId="r12"
              revision={7}
              action={text.action}
              requestedBy={text.requestedBy}
              permission={text.permission}
              expires={text.expires}
              labels={text.card}
              onApprove={() => send({ requestId: 'r12', revision: 7, decision: 'approve' })}
              onReject={(_, revision, reason) => send({ requestId: 'r12', revision: Number(revision), decision: 'reject', reason })}
            >
              {/* What the person approves, above the buttons and in full: files here, or the text to send, or a table of the changes. */}
              <ArtifactList>
                <ArtifactRow name={text.posts} author={text.contentAgent} version={3} href="#artifact-21" icon={fileIcon} versionLabel={text.version} openLabel={text.open} />
                <ArtifactRow name={text.covers} author={text.designAgent} version={1} href="#artifact-22" icon={fileIcon} versionLabel={text.version} openLabel={text.open} />
              </ArtifactList>
            </ApprovalCard>
          </section>

          <div className="approval-stack approval-queue">
            <section className="approval-stack">
              <h2 className="approval-eyebrow">{text.waiting}</h2>
              <DenseList items={[
                { href: '#r14', title: text.leads, note: text.leadsNote },
                { href: '#r12', title: text.action, note: text.postsNote, current: true },
                { href: '#r15', title: text.emails, note: text.emailsNote },
              ]} />
            </section>
            <section className="approval-stack">
              <h2 className="approval-eyebrow">{text.decided}</h2>
              <DenseList items={[
                { href: '#r11', title: text.report, note: text.reportNote },
                { href: '#r10', title: text.prices, note: text.pricesNote },
                { href: '#r9', title: text.restart, note: text.restartNote },
              ]} />
            </section>
          </div>
        </div>
      </main>
    </>
  )
}
