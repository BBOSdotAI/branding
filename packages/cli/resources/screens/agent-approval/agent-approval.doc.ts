import type { ResourceDoc } from '../../../../core/src/doc-types.ts'

export const doc = {
  name: 'Agent approvals',
  kind: 'screen',
  group: 'agents',
  status: 'stable',
  delivery: 'copy',
  description: 'Approve or reject what an agent wants to do, with the queue beside it.',
  related: ['component/approval-card', 'primitive/dense-list'],
} satisfies ResourceDoc
