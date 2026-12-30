import type { ResourceDoc } from '../../../../core/src/doc-types.ts'

export const doc = {
  name: 'Sign in',
  kind: 'screen',
  group: 'forms',
  status: 'stable',
  delivery: 'copy',
  description: 'Sign in with email and password, or with Google.',
  related: ['primitive/input', 'primitive/card'],
} satisfies ResourceDoc
