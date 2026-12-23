/** The sidebar of /docs, in order. Except for '', 'icons' and 'tokens', each page is one "##" section of DESIGN.md. Titles are in messages/, under "docs.pages". */
export const DOC_PAGES = [
  { group: 'start', slug: '' },
  { group: 'start', slug: 'overview' },
  { group: 'foundations', slug: 'colors' },
  { group: 'foundations', slug: 'typography' },
  { group: 'foundations', slug: 'layout' },
  { group: 'foundations', slug: 'elevation-depth' },
  { group: 'foundations', slug: 'shapes' },
  { group: 'foundations', slug: 'icons' },
  { group: 'foundations', slug: 'tokens' },
  { group: 'foundations', slug: 'motion-micro-interaction' },
  { group: 'guidelines', slug: 'voice-content-strategy' },
  { group: 'guidelines', slug: 'components' },
  { group: 'guidelines', slug: 'dos-and-donts' },
] as const

export type DocSlug = (typeof DOC_PAGES)[number]['slug']

export const docPath = (slug: string) => (slug ? `/docs/${slug}` : '/docs')

/** The name of the page in messages/. */
export const docKey = (slug: DocSlug) => slug || 'start'
