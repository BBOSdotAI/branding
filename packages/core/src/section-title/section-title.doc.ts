import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'SectionTitle',
  kind: 'primitive',
  group: 'patterns',
  status: 'stable',
  delivery: 'package',
  description: 'Opens a part of a slide deck or an article: an eyebrow, a heading and, beside them, a pattern.',
  related: ['illustration/pattern', 'primitive/page-header'],
  props: {
    title: { type: 'ReactNode', description: 'The heading.' },
    eyebrow: { type: 'ReactNode', description: 'Above the heading, such as the number of the part.' },
    pattern: { type: 'PatternName', description: 'A pattern beside the words. Without it there are only words.' },
    titleAs: { type: "'h2' | 'h3'", default: "'h2'", description: 'The level of the heading, which also sets its size.' },
  },
  guidelines: {
    do: { level: 'Follow the order of headings on the page.' },
    dont: { many: 'Give a pattern to one section title on a screen, not to each.' },
  },
  a11y: {
    heading: 'The title is a real heading; the pattern is skipped by a screen reader.',
    narrow: 'In a narrow place the pattern moves below the words, so nothing is covered.',
  },
  examples: {
    part: {
      title: 'A part of a deck',
      code: '<SectionTitle eyebrow="Part 2" title="One agent runs the team" pattern="orbital" />',
    },
  },
} satisfies ComponentDoc
