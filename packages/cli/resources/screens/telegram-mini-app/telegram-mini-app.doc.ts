import type { ResourceDoc } from '../../../../core/src/doc-types.ts'

export const doc = {
  name: 'Telegram Mini App',
  kind: 'screen',
  group: 'data',
  status: 'stable',
  delivery: 'copy',
  description: 'Telegram Mini App: the tasks of one person.',
  related: ['component/task-card'],
} satisfies ResourceDoc
