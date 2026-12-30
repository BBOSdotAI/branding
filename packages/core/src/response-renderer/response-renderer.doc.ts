import type { ComponentDoc } from '../doc-types.ts'

const TEXT = "{ id: 'a', type: 'text', text: 'Three of the 14 open orders have no owner. The oldest one has waited for 9 days.' }"

export const doc = {
  name: 'ResponseRenderer',
  kind: 'component',
  group: 'agents',
  status: 'experimental',
  delivery: 'package',
  description: 'The answer of an agent, also while it still arrives. It takes blocks of text, code, quotes and artifacts, and never a string of HTML.',
  keywords: 'markdown, answer, message, streaming',
  whenToUse: ['For an answer in a chat, or the text result of a run.'],
  whenNotToUse: ['For the steps on the way to the answer: use a RunTimeline.', 'For the list of files a run made: use ArtifactRow by itself.'],
  related: ['component/chat-composer', 'component/artifact-row', 'component/tool-call'],
  props: {
    blocks: { type: "{ id, type: 'text' | 'code' | 'quote' | 'artifact', ... }[]", description: 'The parts, in order. text: { text }, a string or elements built from the parsed Markdown. code: { code, language? }. quote: { text, source, href? }. artifact: { name, author, version, href }. Each id is used once and stays the same while the block grows. The shape can still change while this component is experimental.' },
    streaming: { type: 'boolean', default: 'false', description: 'The last block still grows.' },
    error: { type: 'string', description: 'Why the answer stopped before its end. What has arrived stays.' },
    labels: { type: '{ code?, waiting?, empty?, version?, open? }', description: 'Your own words for the English ones.' },
  },
  guidelines: {
    do: {
      parse: 'Turn the Markdown of the model into blocks in the project, with the parser it already uses.',
      sources: 'Show where a statement comes from with a quote block.',
    },
    dont: {
      html: 'Do not put HTML from a model on the page with dangerouslySetInnerHTML, also not in a text block.',
      split: 'Do not start a new block for every few words: a screen reader reads each finished block.',
    },
  },
  a11y: {
    live: 'A finished block is announced once. The block that still grows is not read word by word.',
    links: 'Only addresses of the web and of this site become links. Any other address stays text.',
    motion: 'The mark at the end of a growing text does not blink when the person asks for less motion.',
  },
  examples: {
    answer: {
      title: 'A finished answer',
      code: `<ResponseRenderer blocks={[${TEXT}, { id: 'b', type: 'code', language: 'sql', code: 'SELECT id, created_at\\nFROM orders\\nWHERE owner IS NULL' }, { id: 'c', type: 'quote', text: 'Every open order has an owner within one day.', source: 'Sales handbook, page 4', href: '#handbook' }, { id: 'd', type: 'artifact', name: 'orders-without-owner.csv', author: 'Research Agent', version: 1, href: '#file' }]} />`,
    },
    streaming: { title: 'While it arrives', code: "<ResponseRenderer streaming blocks={[{ id: 'a', type: 'text', text: 'Three of the 14 open orders have no' }]} />" },
    elements: { title: 'Text with a list', code: "<ResponseRenderer blocks={[{ id: 'a', type: 'text', text: <>These orders have <strong>no owner</strong>:<ul><li>Order 1042</li><li>Order 1057</li></ul></> }]} />" },
    waiting: { title: 'Before the first word', code: '<ResponseRenderer streaming blocks={[]} />' },
    stopped: { title: 'It stopped before the end', code: `<ResponseRenderer blocks={[${TEXT}]} error="The connection was lost. Send the message again to get the rest." />` },
    empty: { title: 'No answer', code: '<ResponseRenderer blocks={[]} />' },
  },
  playground: { code: `<ResponseRenderer blocks={[${TEXT}]} />`, props: ['streaming'] },
} satisfies ComponentDoc
