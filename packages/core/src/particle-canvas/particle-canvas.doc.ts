import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'ParticleCanvas',
  kind: 'motion',
  group: 'motion',
  status: 'stable',
  delivery: 'package',
  description: 'The dot field of 88OS, for a hero, a loading state or an empty state. Full width and 200px high unless you set a size.',
  related: ['motion/reveal', 'screen/landing-hero', 'illustration/social-cover'],
  props: {
    mode: { type: "'wave' | 'attract' | 'disperse' | 'orbit' | 'sphere'", default: "'wave'", description: 'wave for a hero, attract for intake, disperse for growth, orbit for processing, sphere for waiting on agents. A new mode morphs from the old one.' },
    count: { type: 'number', default: '900', description: 'The number of dots, at most 2000. A small canvas draws fewer.' },
  },
  guidelines: {
    do: { one: 'One canvas on a screen.' },
    dont: { data: 'Do not put it behind dense data, or in place of a product image or real data.' },
  },
  a11y: {
    decoration: 'A screen reader skips it: say what is happening in words beside it.',
    motion: 'With reduced motion it is one still frame. It also rests off screen and in a hidden tab.',
  },
  examples: {
    hero: {
      title: 'Hero',
      code: '<ParticleCanvas />',
    },
    waiting: {
      title: 'Waiting for agents',
      code: '<EmptyState title="Agents are working" icon={<ParticleCanvas mode="sphere" style={{ width: 160, height: 160 }} />}>The report appears here.</EmptyState>',
    },
  },
  playground: { code: '<ParticleCanvas mode="sphere" />', props: ['mode'] },
} satisfies ComponentDoc
