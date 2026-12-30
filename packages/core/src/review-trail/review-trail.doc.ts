import type { ComponentDoc } from '../doc-types.ts'

const PERSON = "{ kind: 'person', name: 'Lan Tran' }"
const AGENT = "{ kind: 'agent', name: 'Content Agent' }"
const BACK = `{ id: 'r1', version: 1, at: '23 Dec 14:08', author: ${AGENT}, summary: 'First draft of 12 posts', decision: { by: ${PERSON}, at: '23 Dec 14:12', result: 'rejected', reason: 'Two posts name a price that has ended.' } }`

export const doc = {
  name: 'ReviewTrail',
  kind: 'component',
  group: 'agents',
  status: 'experimental',
  delivery: 'package',
  description: 'The versions of one piece of work, who decided on each, and why one was sent back. The reason stands between the version it is about and the one that answers it.',
  keywords: 'version history, revisions, feedback',
  whenToUse: ['For work that an agent makes and a person checks, when it can go back and forth.'],
  whenNotToUse: ['For one action that needs permission: use an ApprovalCard.', 'For everything that happened in a run: use a RunTimeline.'],
  related: ['component/approval-card', 'component/run-timeline', 'component/artifact-row'],
  props: {
    label: { type: 'string', description: 'Names the list: what was reviewed.' },
    revisions: { type: '{ id, version, at, author, summary, decision?: { by, at, result, reason? } }[]', description: "The versions, the oldest first. Only the last one can be decided. author and by are { kind: 'person' | 'agent', name }, result is 'approved' or 'rejected'. The shape can still change while this component is experimental." },
    onApprove: { type: '(revisionId: string) => Promise<string | void>', description: 'Sends the approval of the last version. Return the message to show when the server refuses, or nothing when it accepts.' },
    onReject: { type: '(revisionId: string, reason: string) => Promise<string | void>', description: 'As onApprove, with the reason the person typed.' },
    labels: { type: '{ version?, approve?, ... }', description: 'Your own words for every English word, also in the reject dialog.' },
    container: { type: 'Element | RefObject', description: 'Where the reject dialog is added, when a theme is set on a part of the page.' },
  },
  guidelines: {
    do: {
      server: 'Check on the server that this person may decide, and that the version is still the last one.',
      summary: 'Write in summary what changed since the version before.',
    },
    dont: {
      early: 'Do not pass onApprove or onReject before the person can see the version itself.',
      self: 'Do not let an agent approve its own version.',
    },
  },
  a11y: {
    list: 'It is an ordered list. A version that answers a reason says so in words, not only by its place.',
    status: 'The state of the last version is in a status region, so a decision is announced.',
    locked: 'The buttons follow the rules of ApprovalCard: one decision, locked while the server answers, a reason for each rejection.',
  },
  examples: {
    pending: {
      title: 'The second version waits for a decision',
      code: `<ReviewTrail label="Posts for week 52" revisions={[${BACK}, { id: 'r2', version: 2, at: '23 Dec 14:15', author: ${AGENT}, summary: 'Took the price out of posts 4 and 9' }]} onApprove={async () => {}} onReject={async () => {}} />`,
    },
    approved: {
      title: 'Approved, with nothing left to do',
      code: `<ReviewTrail label="Posts for week 51" revisions={[${BACK}, { id: 'r2', version: 2, at: '23 Dec 14:15', author: ${PERSON}, summary: 'Wrote posts 4 and 9 again by hand', decision: { by: ${PERSON}, at: '23 Dec 14:20', result: 'approved' } }]} />`,
    },
    replaced: {
      title: 'A version that nobody decided on',
      code: `<ReviewTrail label="Price list" revisions={[{ id: 'r1', version: '1.0', at: '09:00', author: ${AGENT}, summary: 'Prices of last week' }, { id: 'r2', version: '1.1', at: '09:40', author: ${AGENT}, summary: 'Prices of this week' }]} />`,
    },
    refused: {
      title: 'The server refuses',
      code: `<ReviewTrail label="Price list" revisions={[{ id: 'r1', version: 3, at: '09:40', author: ${AGENT}, summary: 'Prices of this week' }]} onApprove={async () => 'Version 4 has just arrived. Load the page again.'} />`,
    },
    empty: { title: 'No version yet', code: '<ReviewTrail label="Price list" revisions={[]} />' },
    loading: { title: 'While the versions load', code: '<Skeleton label="Loading the versions" lines={4} />' },
  },
} satisfies ComponentDoc
