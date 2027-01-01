import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Avatar',
  kind: 'primitive',
  group: 'feedback',
  status: 'experimental',
  delivery: 'package',
  description: 'A person or an agent as a small picture, or as initials when there is none. A person is round, an agent is square.',
  keywords: 'profile picture, user, initials',
  whenToUse: ['Who made, sent or decided something, next to the name.'],
  whenNotToUse: ['As the only sign of who it is, when the name fits.', 'For the brand: use the Logo.'],
  related: ['component/agent-card', 'illustration/logo'],
  props: {
    name: { type: 'string', description: 'The full name. Screen readers read it, and the initials come from it.' },
    src: { type: 'string', description: 'The picture. The initials show until it has loaded, and when it cannot load.' },
    kind: { type: "'person' | 'agent'", default: "'person'", description: 'Round for a person, square for an agent.' },
    size: { type: "'small' | 'medium' | 'large'", default: "'medium'", description: '24, 32 or 48px. The small one shows one letter.' },
  },
  guidelines: {
    do: {
      hidden: 'Pass aria-hidden when the name stands next to it, or it is read twice.',
      kind: 'Set the kind of an agent: people must see that a machine did it.',
    },
    dont: {
      face: 'Do not give an agent the photo of a person.',
      colour: 'Do not give each name its own colour: colour is for status.',
    },
  },
  a11y: {
    name: 'It is an image named after the person or the agent. The initials are not read.',
  },
  examples: {
    kinds: { title: 'A person and an agent', code: '<div style={{ display: \'flex\', gap: 8 }}><Avatar name="Lan Tran" /><Avatar name="Publish Agent" kind="agent" /></div>' },
    sizes: { title: 'Sizes', code: '<div style={{ display: \'flex\', alignItems: \'center\', gap: 8 }}><Avatar name="Lan Tran" size="small" /><Avatar name="Lan Tran" /><Avatar name="Lan Tran" size="large" /></div>' },
    broken: { title: 'A picture that cannot load', code: '<Avatar name="Lan Tran" src="data:," />' },
  },
  playground: { code: '<Avatar name="Publish Agent" kind="agent" size="large" />', props: ['kind', 'size'] },
} satisfies ComponentDoc
