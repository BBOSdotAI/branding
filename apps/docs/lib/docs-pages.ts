/**
 * The sidebar of /docs, in order. path is the address, the key of the title in messages/ under "docs.pages",
 * and the text: content/docs/<path>.<locale>.md, or the section of content/design.*.md that "design" names.
 */
export const DOC_PAGES = [
  { path: 'introduction/overview' },
  { path: 'introduction/philosophy' },
  { path: 'introduction/architecture' },
  { path: 'getting-started/installation' },
  { path: 'getting-started/quick-start' },
  { path: 'getting-started/project-setup' },
  { path: 'foundations/colors', design: 'colors' },
  { path: 'foundations/typography', design: 'typography' },
  { path: 'foundations/layout', design: 'layout' },
  { path: 'foundations/shapes', design: 'shapes' },
  { path: 'foundations/elevation', design: 'elevation-depth' },
  { path: 'foundations/motion', design: 'motion-micro-interaction' },
  { path: 'foundations/icons' },
  { path: 'foundations/voice', design: 'voice-content-strategy' },
  { path: 'tokens/architecture' },
  { path: 'tokens/css-variables' },
  { path: 'tokens/themes' },
  { path: 'library/primitives' },
  { path: 'library/components' },
  { path: 'library/blocks-and-screens' },
  { path: 'customization/theming' },
  { path: 'customization/styling' },
  { path: 'customization/extending' },
  { path: 'ai/cli' },
  { path: 'ai/mcp' },
  { path: 'ai/agent-instructions' },
  { path: 'ai/design-md-and-llms-txt' },
  { path: 'resources/accessibility' },
  { path: 'resources/dos-and-donts', design: 'dos-and-donts' },
  { path: 'resources/migration' },
] as const satisfies { path: string, design?: string }[]

export type DocPath = (typeof DOC_PAGES)[number]['path']
export type DocGroup = DocPath extends `${infer Group}/${string}` ? Group : never

export const DOCS = '/docs'
export const docHref = (path: DocPath) => `${DOCS}/${path}`

const groupOf = (path: DocPath) => path.split('/')[0] as DocGroup

export const DOC_GROUPS = [...new Set(DOC_PAGES.map(({ path }) => groupOf(path)))]
  .map((group) => ({ group, paths: DOC_PAGES.map(({ path }) => path).filter((path) => groupOf(path) === group) }))
