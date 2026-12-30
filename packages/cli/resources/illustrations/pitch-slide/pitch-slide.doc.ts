import type { ResourceDoc } from '../../../../core/src/doc-types.ts'

export const doc = {
  name: 'Pitch slide',
  kind: 'illustration',
  group: 'fabric',
  status: 'stable',
  delivery: 'copy',
  description: 'One slide, 1920 × 1080.',
  related: ['component/workflow', 'illustration/social-cover'],
} satisfies ResourceDoc
