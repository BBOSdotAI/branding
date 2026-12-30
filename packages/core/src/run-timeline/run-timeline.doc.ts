import type { ComponentDoc } from '../doc-types.ts'

const PERSON = "{ kind: 'person', name: 'Lan Tran' }"
const RESEARCH = "{ kind: 'agent', name: 'Research Agent' }"
const PUBLISH = "{ kind: 'agent', name: 'Publish Agent' }"

export const doc = {
  name: 'RunTimeline',
  kind: 'component',
  group: 'agents',
  status: 'experimental',
  delivery: 'package',
  description: 'What the agents did in a run, step by step, and where it stands now. A step that waits for a person stands out more than one that runs.',
  keywords: 'activity, log, history, steps, trace',
  whenToUse: ['On the page of one run, for the person who follows it or has to find out why it stopped.'],
  whenNotToUse: ['To show agents that work side by side: use a Workflow.', 'For the versions of one document: use a ReviewTrail.', 'For how far a run is: use TaskProgress.'],
  related: ['component/tool-call', 'component/review-trail', 'component/workflow', 'component/task-progress'],
  props: {
    label: { type: 'string', description: 'Names the list: "Weekly report, run 12".' },
    events: { type: '{ id, at, actor: { kind, name }, state, title, detail?, content? }[]', description: 'The steps, the oldest first. state is the state of the step now, at the time as it is shown. content goes under the step, such as a ToolCall or an ApprovalCard. The shape can still change while this component is experimental.' },
    live: { type: 'boolean', default: 'false', description: 'The run goes on: a screen reader hears new steps and new states.' },
    labels: { type: '{ approval?, failed?, empty?, ... }', description: 'Your own words for the nine states and for an empty run.' },
  },
  guidelines: {
    do: {
      now: 'Change the state of the step when it changes, instead of adding a step that says so.',
      why: 'Write in detail why a step failed and what happens next.',
    },
    dont: {
      noise: 'Do not list every call of a tool as a step: put the calls under the step they belong to.',
      old: 'Do not set live on a run that has ended.',
    },
  },
  a11y: {
    list: 'It is an ordered list. Each row reads what happened, its state, who did it and when.',
    live: 'With live, new steps and new states are announced after what is being read.',
    colour: 'The word of the state is always there, so nothing depends on the colour of the dot.',
  },
  examples: {
    waiting: {
      title: 'A run that waits for a person',
      code: `<RunTimeline live label="Posts for week 52" events={[{ id: 'e1', at: '14:02', actor: ${PERSON}, state: 'done', title: 'Started the run' }, { id: 'e2', at: '14:03', actor: ${RESEARCH}, state: 'done', title: 'Read last week’s numbers', detail: '9 posts, 3 of them with more than 1,000 views.' }, { id: 'e3', at: '14:05', actor: ${PUBLISH}, state: 'approval', title: 'Publish 12 posts to the company page' }, { id: 'e4', at: '14:05', actor: ${RESEARCH}, state: 'running', title: 'Watch the comments' }]} />`,
    },
    failed: {
      title: 'A step that failed',
      code: `<RunTimeline label="Customer list" events={[{ id: 'e1', at: '09:10', actor: ${RESEARCH}, state: 'done', title: 'Opened the list' }, { id: 'e2', at: '09:11', actor: ${RESEARCH}, state: 'failed', title: 'Read the calendar', detail: 'The calendar is private. Share it with the agent, then run this step again.' }, { id: 'e3', at: '09:11', actor: ${PUBLISH}, state: 'cancelled', title: 'Send the invitations' }]} />`,
    },
    empty: { title: 'No steps yet', code: '<RunTimeline live label="Customer list" events={[]} />' },
    loading: { title: 'While the run loads', code: '<Skeleton label="Loading the run" lines={4} />' },
    whole: {
      title: 'A whole run, with a call, a decision and a review',
      code: `<RunTimeline live label="Posts for week 52" events={[{ id: 'e1', at: '14:02', actor: ${RESEARCH}, state: 'done', title: 'Collect the open orders', content: <ToolCall call={{ id: 'c1', tool: 'crm.search_orders', state: 'done', input: '{ "week": 52 }', output: '14 orders', durationMs: 1240 }} /> }, { id: 'e2', at: '14:20', actor: ${PERSON}, state: 'done', title: 'Review the text', content: <ReviewTrail label="Posts for week 52" revisions={[{ id: 'r1', version: 1, at: '14:08', author: ${PUBLISH}, summary: 'First draft of 12 posts', decision: { by: ${PERSON}, at: '14:12', result: 'rejected', reason: 'Two posts name a price that has ended.' } }, { id: 'r2', version: 2, at: '14:15', author: ${PUBLISH}, summary: 'Took the price out of posts 4 and 9', decision: { by: ${PERSON}, at: '14:20', result: 'approved' } }]} /> }, { id: 'e3', at: '14:21', actor: ${PUBLISH}, state: 'approval', title: 'Waits before it publishes', content: <ApprovalCard requestId="r12" revision={2} action="Publish 12 posts to the company page" requestedBy="Publish Agent" permission="Post to Facebook" expires="24 Dec 17:00" onApprove={async () => {}} onReject={async () => {}} /> }]} />`,
    },
  },
} satisfies ComponentDoc
