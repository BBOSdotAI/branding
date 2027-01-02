import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Badge',
  kind: 'primitive',
  group: 'data',
  status: 'experimental',
  delivery: 'package',
  description: 'One or two words, or a number, about the thing beside it.',
  keywords: 'label, chip, count, pill',
  related: ['component/badge', 'component/priority-tag', 'primitive/tag'],
  props: {
    tone: { type: "'neutral' | 'success' | 'running' | 'review' | 'warning' | 'danger'", default: "'neutral'", description: 'What the words mean. Every tone but neutral has a dot in its colour.' },
    look: { type: "'soft' | 'solid' | 'outline'", default: "'soft'", description: 'How much it stands out.' },
    size: { type: "'sm' | 'md'", default: "'md'", description: '20 or 24px high.' },
  },
  guidelines: {
    do: {
      short: 'Keep it to one or two words: "New", "Beta", "3".',
      words: 'Say the meaning in words too: the colour of the dot is not enough.',
    },
    dont: {
      status: 'Do not use it for the state of a task: StatusBadge knows the eight states.',
      press: 'Do not make it a button.',
    },
  },
  a11y: {
    text: 'A screen reader reads it as part of the text around it. Give a lone number a name with aria-label and role="img".',
  },
  examples: {
    tones: { title: 'Tones', code: '<><Badge>Draft</Badge><Badge tone="success">Live</Badge><Badge tone="running">Running</Badge><Badge tone="review">In review</Badge><Badge tone="warning">Expires soon</Badge><Badge tone="danger">Failed</Badge></>' },
    looks: { title: 'Looks', code: '<><Badge>Soft</Badge><Badge look="solid">Solid</Badge><Badge look="outline">Outline</Badge></>' },
    sizes: { title: 'Small, and a number', code: '<><Badge size="sm" tone="success">Live</Badge><Badge size="sm">12</Badge><Badge size="sm" look="solid">3</Badge></>' },
  },
  playground: { code: '<Badge>Beta</Badge>', props: ['tone', 'look', 'size'] },
} satisfies ComponentDoc
