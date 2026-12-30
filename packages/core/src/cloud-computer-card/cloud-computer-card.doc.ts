import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'CloudComputerCard',
  kind: 'component',
  group: 'cards',
  status: 'stable',
  delivery: 'package',
  description: 'How much of one machine is in use: CPU, memory and storage.',
  whenToUse: ['For a machine that agents work on, where a person has to see that it runs out of room.'],
  whenNotToUse: ['For the tokens or the context of a chat: use a UsageMeter.', 'For one number: use a KpiTile.'],
  related: ['component/agent-card', 'component/usage-meter'],
  props: {
    name: { type: 'string', description: 'The machine.' },
    cpu: { type: 'number | null | undefined', description: 'Use in percent, 0 to 100. null or undefined when not known.' },
    memory: { type: 'number | null | undefined', description: 'As cpu.' },
    storage: { type: 'number | null | undefined', description: 'As cpu.' },
    labels: { type: '{ cpu?, memory?, storage?, unknown? }', description: 'Your own words. unknown defaults to n/a.' },
    icon: { type: 'ReactNode', description: 'An svg with its own size, next to the name.' },
    titleAs: { type: "'h2' | 'h3'", default: "'h3'", description: 'The level of the heading. The look stays the same.' },
  },
  guidelines: {
    do: { unknown: 'Pass null when a value is not known: an empty bar would read as 0.' },
    dont: { colour: 'Do not colour a full bar: the number says it.' },
  },
  a11y: {
    bar: 'Each bar has the name of what it measures and tells its value. The percent is written next to it.',
  },
  examples: {
    basic: { title: 'Cloud computer', code: '<CloudComputerCard name="Cloud Computer 01" cpu={32} memory={68} storage={24} />' },
    unknown: { title: 'With an unknown value', code: '<CloudComputerCard name="Cloud Computer 02" cpu={6} memory={100} storage={null} />' },
  },
} satisfies ComponentDoc
