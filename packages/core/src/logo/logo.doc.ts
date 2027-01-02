import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Logo',
  kind: 'illustration',
  group: 'brand',
  status: 'stable',
  delivery: 'package',
  description: 'The dot mark and the word 88OS. font-size sets its size and color its colour.',
  related: ['illustration/pattern', 'component/top-bar'],
  props: {
    markOnly: { type: 'boolean', description: 'Only the dot mark, for a narrow place or a square. A screen reader still gets the word.' },
  },
  guidelines: {
    do: { space: 'Keep clear space of at least the height of the "8" around it, and high contrast: light on dark, or dark on light.' },
    dont: { redraw: 'Do not bend, outline or glow it, and do not build another one from fonts or dots.' },
  },
  a11y: {
    name: 'The mark is decoration: a screen reader says 88OS once.',
    link: 'When it is a link, give the link the height of a control, as the brand of TopBar does.',
  },
  examples: {
    sizes: {
      title: 'Small, large and the mark alone',
      code: '<div><Logo /> <Logo style={{ fontSize: 48 }} /> <Logo markOnly style={{ fontSize: 48 }} /></div>',
    },
    bar: {
      title: 'In the top bar',
      code: '<TopBar brand={{ label: <Logo />, href: \'/\' }} />',
    },
  },
  playground: { code: '<Logo />', props: ['markOnly'] },
} satisfies ComponentDoc
