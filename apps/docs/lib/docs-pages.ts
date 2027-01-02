/**
 * The sidebar of /docs, in order. path is the address, the key of the title in messages/ under "docs.pages",
 * and the text: content/docs/<path>.<locale>.md, or the section of content/design.*.md that "design" names.
 */
export const DOC_PAGES = [
  { path: 'getting-started/introduction' },
  { path: 'getting-started/installation' },
  { path: 'getting-started/quick-start' },
  { path: 'getting-started/project-setup' },
  { path: 'foundations/colors', design: 'colors' },
  { path: 'foundations/typography', design: 'typography' },
  { path: 'foundations/spacing', design: 'layout' },
  { path: 'foundations/radius', design: 'shapes' },
  { path: 'foundations/shadows', design: 'elevation-depth' },
  { path: 'foundations/motion', design: 'motion-micro-interaction' },
  { path: 'foundations/icons' },
  { path: 'foundations/logo-and-patterns', design: 'logo-patterns' },
  { path: 'theming/tokens' },
  { path: 'theming/css-variables' },
  { path: 'theming/dark-and-light' },
  { path: 'theming/custom-themes' },
  { path: 'theming/styling' },
  { path: 'theming/extending' },
  { path: 'components/primitives' },
  { path: 'components/components' },
  { path: 'components/screens' },
  { path: 'patterns/forms' },
  { path: 'patterns/agent-approval' },
  { path: 'patterns/empty-loading-and-error' },
  { path: 'patterns/lists-and-tables' },
  { path: 'guidelines/accessibility' },
  { path: 'guidelines/responsive-design' },
  { path: 'guidelines/best-practices', design: 'dos-and-donts' },
  { path: 'guidelines/voice', design: 'voice-content-strategy' },
  { path: 'ai/cli' },
  { path: 'ai/mcp' },
  { path: 'ai/agent-instructions' },
  { path: 'ai/design-md-and-llms-txt' },
  { path: 'resources/philosophy' },
  { path: 'resources/architecture' },
  { path: 'resources/migration' },
] as const satisfies { path: string, design?: string }[]

export type DocPath = (typeof DOC_PAGES)[number]['path']
export type DocGroup = DocPath extends `${infer Group}/${string}` ? Group : never

export const DOCS = '/docs'
export const docHref = (path: DocPath) => `${DOCS}/${path}`

export const groupOf = (path: DocPath) => path.split('/')[0] as DocGroup

export const DOC_GROUPS = [...new Set(DOC_PAGES.map(({ path }) => groupOf(path)))]
  .map((group) => ({ group, paths: DOC_PAGES.map(({ path }) => path).filter((path) => groupOf(path) === group) }))

/** The section of content/design.*.md that a page shows, or "". */
export const designOf = (path: DocPath) => {
  const page = DOC_PAGES.find((page) => page.path === path)!
  return 'design' in page ? page.design : ''
}
