import type { ResourceDoc } from '../../../../core/src/doc-types.ts'

export const doc = {
  name: 'Sprint board',
  kind: 'screen',
  group: 'data',
  status: 'stable',
  delivery: 'copy',
  description: 'Sprint board with a "Create task" dialog.',
  related: ['component/kanban-board', 'component/task-card', 'primitive/dialog'],
} satisfies ResourceDoc
