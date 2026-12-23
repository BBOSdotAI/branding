/** name is the one in the kit. DESIGN.md and the code use it, so the site also shows it beside a translated title. */
export type Example = { slug: string, name: string, title: string, use: string, code: string }

/** The files in kit/components, in the order of the pages. Titles and descriptions are in messages/, under "components.groups". */
const FILES = ['logo', 'patterns', 'motion', 'buttons', 'forms', 'badges', 'cards', 'data', 'overlays', 'navigation', 'fabric', 'agents', 'states'] as const

const EXAMPLE = /^<section data-example="([^"]+)" data-use="([^"]+)">\n([\s\S]*?)\n<\/section>$/gm

export const slugify = (title: string) => title.toLowerCase().replaceAll("'", '').replace(/[^a-z0-9]+/g, '-')

const parseExamples = (html: string): Example[] => [...html.matchAll(EXAMPLE)]
  .map(([, title, use, body]) => ({ slug: slugify(title), name: title, title, use, code: body.replace(/^ {2}/gm, '') }))

/** read returns the text of a file in the kit. */
export const loadGroups = (read: (path: string) => string) => FILES
  .map((file) => ({ file, examples: parseExamples(read(`components/${file}.html`)) }))

/** texts: messages/examples.<locale>.json */
export const translateGroups = (groups: ExampleGroup[], texts: Record<string, Pick<Example, 'title' | 'use'>>) => groups
  .map(({ file, examples }) => ({ file, examples: examples.map((example) => ({ ...example, ...texts[example.slug] })) }))

export type ExampleGroup = ReturnType<typeof loadGroups>[number]
