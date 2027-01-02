import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'Progress',
  kind: 'primitive',
  group: 'feedback',
  status: 'experimental',
  delivery: 'package',
  description: 'How much of something that runs is done, as a bar or a ring.',
  keywords: 'progress bar, loading, spinner',
  related: ['primitive/skeleton', 'component/task-progress', 'primitive/slider'],
  props: {
    label: { type: 'string', description: 'What is going on: "Uploading the logo".' },
    value: { type: 'number | null', description: 'How much is done. null while that is not known: then a part of the bar runs along it.' },
    max: { type: 'number', default: '100', description: 'The value when all is done.' },
    look: { type: "'bar' | 'ring'", default: "'bar'", description: 'A bar as wide as its place, or a ring of 44px with the words beside it.' },
    tone: { type: "'accent' | 'success' | 'danger'", default: "'accent'", description: 'The colour of the done part.' },
  },
  guidelines: {
    do: {
      known: 'Give a value as soon as you know it: people wait better when they see the end.',
      what: 'Say in the label what runs, not "Loading".',
    },
    dont: {
      content: 'Do not use it while a page or a list loads: use Skeleton, which holds its place.',
      steps: 'Do not use it for the steps of a task: use TaskProgress.',
    },
  },
  a11y: {
    role: 'It is a progressbar with the label as its name. Without a value a screen reader says that it is busy.',
    motion: 'With reduced motion the part that runs stands still in the middle.',
  },
  examples: {
    bar: { title: 'Bar', code: '<Progress label="Uploading the logo" value={64} />' },
    unknown: { title: 'How long is not known', code: '<Progress label="Starting the computer" value={null} />' },
    tones: { title: 'Done and failed', code: '<><Progress label="Uploaded" value={100} tone="success" /><Progress label="Upload failed" value={38} tone="danger" /></>' },
    ring: { title: 'Ring', code: '<><Progress look="ring" label="Checking links" value={72} /><Progress look="ring" label="Connecting" value={null} /></>' },
  },
  playground: { code: '<Progress label="Uploading the logo" value={64} />', props: ['look', 'tone'] },
} satisfies ComponentDoc
