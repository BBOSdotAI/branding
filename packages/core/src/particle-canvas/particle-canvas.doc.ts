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
    shape: {
      type: "'sphere' | 'ring' | 'wave' | 'galaxy' | 'helix' | 'cube' | 'matrix' | 'field' | 'dither' | 'orbital' | 'radial' | 'cluster' | (index, count, time) => { x, y, z }",
      description: 'A figure in place of the mode. Its dots avoid the pointer and scatter under a press. The last six are the figures of Pattern. A function gives the place of each dot: x and y from -1 to 1 around the middle, y downwards, z from -1, far, to 1, near. time is in seconds.',
    },
    state: { type: "'idle' | 'listening' | 'thinking' | 'speaking'", default: "'idle'", description: 'What a voice agent is doing. Needs a shape. thinking is four balls, whatever the shape is.' },
    spread: { type: 'number', default: '0', description: 'From 0 to 1: the dots drift apart and fade, for example while the page scrolls. Needs a shape.' },
    paused: { type: 'boolean', default: 'false', description: 'Stops the dots where they are. A new look or colour is still drawn.' },
    count: { type: 'number', default: '900, or 3400 with a shape', description: 'The number of dots, at most 2000, or 5000 with a shape. A small canvas draws fewer.' },
  },
  guidelines: {
    do: {
      one: 'One canvas on a screen.',
      even: 'In a shape of your own, put the dots in even rows: at random they clump. Keep the function outside the component.',
    },
    dont: { data: 'Do not put it behind dense data, or in place of a product image or real data.' },
  },
  a11y: {
    decoration: 'A screen reader skips it: say what is happening in words beside it.',
    motion: 'With reduced motion it is one still frame. It also rests off screen and in a hidden tab.',
    pause: 'It moves for as long as it is on screen, so give people a button that sets paused.',
  },
  examples: {
    hero: {
      title: 'Hero',
      code: '<ParticleCanvas />',
    },
    voice: {
      title: 'Voice agent',
      code: '<ParticleCanvas shape="sphere" state="speaking" style={{ height: 320 }} />',
    },
    figure: {
      title: 'A figure of the brand',
      code: '<ParticleCanvas shape="orbital" style={{ height: 320 }} />',
    },
    own: {
      title: 'A shape of your own',
      code: '<ParticleCanvas count={1500} shape={(index, count, time) => ({ x: (index % 60) / 30 - 1, y: Math.floor(index / 60) / (count / 60) - 0.5 + Math.sin((index % 60) / 8 + time) / 8, z: 0.5 })} />',
    },
    waiting: {
      title: 'Waiting for agents',
      code: '<EmptyState title="Agents are working" icon={<ParticleCanvas mode="sphere" style={{ width: 160, height: 160 }} />}>The report appears here.</EmptyState>',
    },
  },
  playground: { code: '<ParticleCanvas shape="sphere" style={{ height: 320 }} />', props: ['shape', 'state', 'mode', 'paused'] },
} satisfies ComponentDoc
