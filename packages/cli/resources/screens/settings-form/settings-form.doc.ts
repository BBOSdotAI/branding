import type { ResourceDoc } from '../../../../core/src/doc-types.ts'

export const doc = {
  name: 'Workspace settings',
  kind: 'screen',
  group: 'forms',
  status: 'stable',
  delivery: 'copy',
  description: 'Workspace settings: checked fields, a save bar and a delete dialog.',
  related: ['primitive/fieldset', 'primitive/dialog', 'primitive/input'],
} satisfies ResourceDoc
