import type { ComponentDoc } from '../doc-types.ts'

const PERMISSIONS = "permissions={[{ value: 'read', label: 'Read the shared folder' }, { value: 'mail', label: 'Send email' }, { value: 'post', label: 'Post to Facebook' }]}"

export const doc = {
  name: 'ChatComposer',
  kind: 'component',
  group: 'agents',
  status: 'experimental',
  delivery: 'package',
  description: 'Where a person gives an agent a task: the text, files, the model, and what the agent may do. Sends once, and stops an answer that runs.',
  keywords: 'prompt, message box, chat input, model selector',
  whenToUse: ['Under a chat with an agent, or to start a run with a written task.'],
  whenNotToUse: ['For a comment between people, or a form with fixed fields: use a Textarea.', 'To search or run a command: use a CommandPalette.'],
  related: ['component/response-renderer', 'component/usage-meter', 'component/approval-card'],
  props: {
    onSend: { type: '({ text, files, model, permissions }) => Promise<string | void>', description: 'Sends the message. Return the message to show when the server refuses: the text stays, and the person can try again. The shape can still change while this component is experimental.' },
    running: { type: 'boolean', default: 'false', description: 'The agent is answering: Stop takes the place of Send. The person can write the next message, not send it.' },
    onStop: { type: '() => Promise<string | void>', description: 'Stops the answer. Then pass running={false}. Without it there is no Stop.' },
    models: { type: '{ value, label }[]', description: 'The models to choose from, the first one chosen.' },
    permissions: { type: '{ value, label }[]', description: 'What the person can let the agent do. Those that are on stand beside the button.' },
    defaultPermissions: { type: 'string[]', default: '[]', description: 'The values that are on from the start.' },
    attach: { type: 'boolean | string', default: 'false', description: 'Lets the person attach files: true for all, or which, as in the accept of a file input.' },
    defaultText: { type: 'string', description: 'The text on the first render, such as a saved draft.' },
    placeholder: { type: 'string', description: 'An example of a task.' },
    labels: { type: '{ message?, send?, stop?, ... }', description: 'Your own words for every English word.' },
    container: { type: 'Element | RefObject', description: 'Where the permissions open, when a theme is set on a part of the page.' },
  },
  guidelines: {
    do: {
      server: 'Check the permissions, the model and the size and type of every file on the server.',
      least: 'Start with the fewest permissions that make sense.',
      running: 'Pass running as soon as the server has the message, and until the answer ends.',
    },
    dont: {
      dangerous: 'Do not offer what cannot be undone as a permission: let the agent ask with an ApprovalCard.',
      clear: 'Do not clear the text yourself: it empties when the server accepts.',
    },
  },
  a11y: {
    keyboard: 'Enter sends and Shift+Enter starts a new line. On a touch screen Enter starts a new line, and the button sends.',
    writing: 'The Enter that chooses a word in a Vietnamese, Chinese or Japanese input method does not send.',
    focus: 'After sending, the focus stays in the text. A refusal is announced as an alert.',
  },
  examples: {
    whole: {
      title: 'With files, a model and permissions',
      code: `<ChatComposer placeholder="Write the posts for next week" attach models={[{ value: 'fast', label: 'Fast' }, { value: 'careful', label: 'Careful' }]} ${PERMISSIONS} defaultPermissions={['read']} onSend={async () => {}} />`,
    },
    simple: { title: 'Only text', code: '<ChatComposer placeholder="Ask about this report" onSend={async () => {}} />' },
    running: { title: 'While the agent answers', code: '<ChatComposer running defaultText="Then send it to the team" onSend={async () => {}} onStop={async () => {}} />' },
    refused: { title: 'The server refuses: press Send', code: '<ChatComposer defaultText="Write the posts for next week" onSend={async () => \'This agent is paused. Turn it on first.\'} />' },
  },
  playground: { code: '<ChatComposer defaultText="Write the posts for next week" attach onSend={async () => {}} onStop={async () => {}} />', props: ['running'] },
} satisfies ComponentDoc
