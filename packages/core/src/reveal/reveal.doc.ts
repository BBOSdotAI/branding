import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Reveal',
  kind: 'motion',
  group: 'motion',
  status: 'stable',
  delivery: 'package',
  description: 'The children rise one after another: at once when in view, otherwise when scrolled into view. For marketing pages.',
  keywords: 'scroll animation, fade in',
  related: ['motion/particle-canvas', 'screen/landing-hero'],
  props: {},
  guidelines: {
    do: { layout: 'Lay the children out with className or style: each one is in an element of its own.' },
    dont: { product: 'Do not use it inside the product, where motion only explains a change of state.' },
  },
  a11y: {
    reach: 'Content is held back by opacity only, so a keyboard and a screen reader reach it, and focus shows it.',
    motion: 'With reduced motion and in print everything is simply there. Without script it still appears.',
  },
  examples: {
    cards: {
      title: 'Three cards',
      code: '<Reveal style={{ display: \'grid\', gap: 16 }}><Card title="Assign">Give work to a person or an agent.</Card><Card title="Review">An admin approves the work.</Card><Card title="Report">Reports go to Telegram.</Card></Reveal>',
    },
  },
} satisfies ComponentDoc
