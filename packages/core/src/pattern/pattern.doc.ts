import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Pattern',
  kind: 'illustration',
  group: 'patterns',
  status: 'stable',
  delivery: 'package',
  description: 'Six pixel patterns for a cover, a slide or a section divider. Each one has one meaning.',
  related: ['primitive/section-title', 'illustration/logo'],
  props: {
    name: { type: "'matrix' | 'field' | 'dither' | 'orbital' | 'radial' | 'cluster'", description: 'matrix is structure, field intelligence, dither computation, orbital orchestration, radial distribution, cluster collaboration.' },
  },
  guidelines: {
    do: { meaning: 'Choose by what the page says, not by how the pattern looks.' },
    dont: { several: 'At most one pattern on a screen, beside the text and never behind it. Never with particles.' },
  },
  a11y: {
    decoration: 'A screen reader skips it: say the idea in the text.',
    colour: 'It has the colour of the text, also in forced colours.',
  },
  examples: {
    meaning: {
      title: 'One agent that directs others',
      code: '<Pattern name="orbital" />',
    },
    small: {
      title: 'Smaller',
      code: '<Pattern name="cluster" style={{ width: 160 }} />',
    },
  },
  playground: { code: '<Pattern name="orbital" />', props: ['name'] },
} satisfies ComponentDoc
