import type { ResourceDoc } from '../../../../core/src/doc-types.ts'

export const doc = {
  name: 'Task dashboard',
  kind: 'screen',
  group: 'data',
  status: 'stable',
  delivery: 'copy',
  description: 'System overview: numbers, a chart and the tasks that need attention.',
  related: ['primitive/kpi-tile', 'primitive/line-chart', 'primitive/table'],
} satisfies ResourceDoc
