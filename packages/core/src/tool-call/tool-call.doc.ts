import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'ToolCall',
  kind: 'component',
  group: 'agents',
  status: 'experimental',
  delivery: 'package',
  description: 'Which tool an agent called, and what came of it. One line, which opens to show what went in and what came out.',
  keywords: 'function call, execution, trace',
  whenToUse: ['In a run, for each call of a tool, an API or another agent.'],
  whenNotToUse: ['For what the agent prepared for a person: use an ArtifactRow.', 'Before a call that needs permission: use an ApprovalCard.'],
  related: ['component/run-timeline', 'component/approval-card', 'component/agent-status'],
  props: {
    call: { type: '{ id, tool, state, input, output?, error?, durationMs }', description: 'The call as data. state is one of the nine states of AgentStatus. durationMs is null when nobody measured it, never 0. The shape can still change while this component is experimental.' },
    defaultOpen: { type: 'boolean', default: 'false', description: 'Shows what went in and came out from the start.' },
    onRetry: { type: '(id: string) => Promise<string | void>', description: 'Runs a failed or cancelled call again. Return the message to show when the server refuses, or nothing when it accepts.' },
    labels: { type: '{ failed?, input?, retry?, ... }', description: 'Your own words for every English word, also the states.' },
  },
  guidelines: {
    do: {
      secrets: 'Take keys, tokens and personal data out of input and output on the server.',
      retry: 'Leave out onRetry when a second run would do harm, such as sending an email twice.',
    },
    dont: {
      raw: 'Do not write the error of a program: say what failed and what the person can do.',
      guess: 'Do not write 0 for a time you do not know.',
    },
  },
  a11y: {
    keyboard: 'Enter or Space opens the line. What scrolls can be reached and scrolled with the keyboard.',
    error: 'The error stands outside the part that opens, so nobody has to look for it.',
    locked: 'While the server answers, the button stays focusable and is marked as disabled.',
  },
  examples: {
    done: {
      title: 'Done',
      code: "<ToolCall defaultOpen call={{ id: 'c1', tool: 'crm.search_orders', state: 'done', input: '{ \"week\": 52, \"status\": \"open\" }', output: '14 orders, 3 without an owner', durationMs: 1240 }} />",
    },
    failed: {
      title: 'Failed, and can run again',
      code: "<ToolCall call={{ id: 'c2', tool: 'facebook.publish_post', state: 'failed', input: '{ \"post\": 7 }', error: 'Facebook did not accept the token of the page. Connect the page again, then try again.', durationMs: 840 }} onRetry={async () => 'The page is not connected yet.'} />",
    },
    states: {
      title: 'Still running, and a time nobody measured',
      code: "<div style={{ display: 'grid', gap: 8 }}><ToolCall call={{ id: 'c3', tool: 'web.read_page', state: 'running', input: 'https://branding.88os.ai', durationMs: null }} /><ToolCall call={{ id: 'c4', tool: 'files.write', state: 'done', input: 'report.md', durationMs: null }} /></div>",
    },
    long: {
      title: 'A long name and a long answer',
      code: "<ToolCall defaultOpen call={{ id: 'c5', tool: 'warehouse.export_customer_onboarding_and_renewal_pipeline', state: 'done', input: 'SELECT * FROM pipeline', output: Array.from({ length: 40 }, (_, row) => `row ${row + 1}: onboarding, waiting for the signed contract of the customer`).join('\\n'), durationMs: 125400 }} />",
    },
  },
  playground: { code: "<ToolCall defaultOpen call={{ id: 'c1', tool: 'crm.search_orders', state: 'done', input: '{ \"week\": 52 }', output: '14 orders', durationMs: 1240 }} />", props: ['defaultOpen'] },
} satisfies ComponentDoc
