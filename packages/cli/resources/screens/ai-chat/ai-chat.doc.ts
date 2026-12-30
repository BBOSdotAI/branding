import type { ResourceDoc } from '../../../../core/src/doc-types.ts'

export const doc = {
  name: 'Chat with an agent',
  kind: 'screen',
  group: 'agents',
  status: 'stable',
  delivery: 'copy',
  description: 'Chat with an agent: a file, a task, a progress bar and a message box.',
  related: ['component/artifact-row', 'component/task-progress', 'primitive/textarea'],
} satisfies ResourceDoc
