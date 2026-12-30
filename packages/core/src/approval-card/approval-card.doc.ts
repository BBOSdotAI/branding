import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'ApprovalCard',
  kind: 'component',
  group: 'cards',
  status: 'stable',
  delivery: 'package',
  description: 'An agent asks a person before it acts. The card shows what will happen, who asks, the permission it needs and when it expires, and sends one decision.',
  keywords: 'permission request, human in the loop, confirm',
  whenToUse: ['Before an agent does what is hard to undo, or what needs a permission it does not have.'],
  whenNotToUse: ['For a document that goes back and forth: use a ReviewTrail.', 'To make sure that a person means their own action: use a Dialog.'],
  related: ['component/artifact-row', 'screen/agent-approval', 'component/review-trail', 'component/run-timeline', 'primitive/dialog'],
  props: {
    requestId: { type: 'string | number', description: 'The request. The lock and the error stay with it when the card switches to another one and back.' },
    revision: { type: 'string | number', description: 'The version on screen. It is sent with the decision, and the server must refuse an old one.' },
    action: { type: 'string', description: 'What the agent will do.' },
    requestedBy: { type: 'string', description: 'Which agent asks.' },
    permission: { type: 'string', description: 'The permission it needs.' },
    expires: { type: 'string', description: 'Until when the request stands, in words.' },
    status: { type: "'pending' | 'approved' | 'rejected' | 'expired'", default: "'pending'", description: 'Only a pending request has buttons.' },
    decidedBy: { type: 'string', description: 'Who decided and when.' },
    reason: { type: 'string', description: 'Why it was rejected.' },
    primary: { type: 'boolean', default: 'true', description: 'False on every card in a list but the selected one.' },
    icon: { type: 'ReactNode', description: 'An svg with its own size next to the decision, hidden from screen readers.' },
    labels: { type: '{ pending?, approve?, ... }', description: 'Your own words for every English word of the card and of the reject dialog.' },
    titleAs: { type: "'h2' | 'h3'", default: "'h3'", description: 'The level of the heading. The look stays the same.' },
    container: { type: 'Element | RefObject', description: 'Where the reject dialog is added, when a theme is set on a part of the page.' },
    onApprove: { type: '(requestId, revision) => Promise<string | void>', description: 'Sends the approval. Return the message to show when the server refuses, or nothing when it accepts. A Server Action that redirects counts as accepted.' },
    onReject: { type: '(requestId, revision, reason) => Promise<string | void>', description: 'As onApprove, with the reason the person typed.' },
  },
  guidelines: {
    do: {
      server: 'Check on the server that this person may decide, that the request has not expired and has no decision yet, and that the revision is the current one. The card only locks while it stays on the page.',
      refresh: 'After the server accepts, pass the new status: the card stays locked until status or revision changes.',
      errors: 'Return a message for a refused request: fetch does not throw on 403 or 409. Any answer but a message or nothing is shown as a failure.',
    },
    dont: {
      trust: 'Do not fill action, requestedBy, permission or expires with text the agent wrote in the browser.',
      early: 'Do not pass onApprove or onReject before what the agent prepared has loaded: the person would decide without seeing it.',
      server: 'From a Server Component the handlers can only be Server Actions.',
    },
  },
  a11y: {
    status: 'The state is in a status region, so a new decision is announced.',
    locked: 'While the server answers, the buttons stay focusable and are marked as disabled.',
    error: 'A refusal is announced as an alert.',
  },
  examples: {
    pending: {
      title: 'Waiting for a decision',
      code: '<ApprovalCard requestId="r12" revision={7} action="Publish 12 posts to the company page" requestedBy="Publish Agent" permission="Post to Facebook" expires="24 Dec 17:00" onApprove={async () => {}} onReject={async () => {}}><ArtifactList><ArtifactRow name="Posts for week 52.docx" author="Content Agent" version={3} href="#posts" /></ArtifactList></ApprovalCard>',
    },
    rejected: {
      title: 'A past decision',
      code: '<ApprovalCard requestId="r9" revision={2} status="rejected" action="Delete 340 old leads" requestedBy="Cleanup Agent" permission="Delete CRM records" expires="23 Dec 18:00" decidedBy="@admin · 23 Dec 09:40" reason="There is no backup yet." />',
    },
  },
} satisfies ComponentDoc
