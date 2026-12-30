import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'UsageMeter',
  kind: 'component',
  group: 'agents',
  status: 'experimental',
  delivery: 'package',
  description: 'How much of the context of a model is used and by what, how much is left, and what it has cost.',
  keywords: 'token usage, context window, cost, budget, quota',
  whenToUse: ['Beside a chat or a run, where the person can still do something about it: take out a file, start again.'],
  whenNotToUse: ['For the processor, memory and storage of a machine: use a CloudComputerCard.', 'For steps that are done: use TaskProgress.', 'For use over time: use a LineChart.'],
  related: ['component/cloud-computer-card', 'component/chat-composer', 'primitive/kpi-tile'],
  props: {
    title: { type: 'string', description: 'What is used up: "Context of this chat".' },
    parts: { type: '{ label: string, tokens: number | null }[]', description: 'What used it, each label once. null when not known, never 0. The shape can still change while this component is experimental.' },
    limit: { type: 'number | null', description: 'How many tokens fit. null when not known: then there is no bar.' },
    cost: { type: '{ amount: number | null, currency: string }', description: 'What it has cost so far, with the code of the currency the server counts in, such as USD.' },
    locale: { type: 'string', default: "'en'", description: 'How numbers are written. Fixed, so that the server and the browser write the same.' },
    labels: { type: '{ tokens?, left?, over?, cost?, unknown? }', description: 'Your own words for the English ones.' },
    titleAs: { type: "'h2' | 'h3'", default: "'h3'", description: 'The level of the heading. The look stays the same.' },
  },
  guidelines: {
    do: {
      server: 'Take the numbers from the answer of the model provider.',
      few: 'Use up to four parts: a fifth has the shade of the first again.',
    },
    dont: {
      zero: 'Do not write 0 for a number you do not have.',
      convert: 'Do not turn the cost into another currency without saying at which rate.',
    },
  },
  a11y: {
    meter: 'The bar is a meter that reads the used and the whole number. The list under it has every part as text.',
    colour: 'The parts are shades of the text colour with a gap between them, and each has a name in the list.',
  },
  examples: {
    chat: {
      title: 'The context of a chat',
      code: "<UsageMeter title=\"Context of this chat\" parts={[{ label: 'Instructions', tokens: 8200 }, { label: 'Files', tokens: 61400 }, { label: 'Messages', tokens: 24900 }]} limit={200000} cost={{ amount: 0.42, currency: 'USD' }} />",
    },
    unknown: {
      title: 'One number is missing',
      code: "<UsageMeter title=\"Context of this chat\" parts={[{ label: 'Instructions', tokens: 8200 }, { label: 'Files', tokens: null }]} limit={200000} cost={{ amount: null, currency: 'USD' }} />",
    },
    over: {
      title: 'Over the limit',
      code: "<UsageMeter title=\"Context of this chat\" parts={[{ label: 'Instructions', tokens: 8200 }, { label: 'Files', tokens: 131000 }]} limit={128000} />",
    },
    empty: { title: 'Nothing used yet', code: "<UsageMeter title=\"Context of this chat\" parts={[{ label: 'Messages', tokens: 0 }]} limit={200000} cost={{ amount: 0, currency: 'USD' }} />" },
    loading: { title: 'While the numbers load', code: '<Card title="Context of this chat"><Skeleton label="Loading the usage" /></Card>' },
  },
} satisfies ComponentDoc
