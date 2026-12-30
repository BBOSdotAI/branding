import type { ResourceDoc } from '../../../../core/src/doc-types.ts'

export const doc = {
  name: 'Run history',
  kind: 'screen',
  group: 'agents',
  status: 'stable',
  delivery: 'copy',
  description: 'Run history: the runs of your agents, filtered by status, with loading, error and empty states.',
  related: ['primitive/table', 'component/agent-status', 'primitive/empty-state'],
} satisfies ResourceDoc
