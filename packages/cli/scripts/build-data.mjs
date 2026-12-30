// Writes data/docs.json, the only thing the CLI knows about the package. It is built from the same
// sources as the DESIGN.md of the site; data/ ships, this script does not.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { componentSection, tokenSection } from '../../../apps/docs/scripts/generate-ai-files.mjs'
import { readComponents } from '../../../apps/docs/scripts/generate-previews.mjs'
import { parseSections, slugify } from '../../../apps/docs/lib/design.ts'
import { RESOURCES } from '../resources/index.ts'
import { STYLE_RULES, TOKEN_GROUPS } from '../../../apps/docs/lib/tokens.ts'

const out = new URL('../data/', import.meta.url)
const { version } = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
const design = await readFile(new URL('../../../apps/docs/content/design.en.md', import.meta.url), 'utf8')

const components = []
for (const component of await readComponents()) {
  const { slug, en } = component
  const markdown = (await componentSection(component)).replace(/^### /, '# ')
  const { name, kind, group, status, delivery, description } = en
  components.push({ name, slug, kind, group, status, delivery, description, markdown })
}
const templates = Object.entries(RESOURCES).map(([slug, { kind, group, status, delivery, description }]) => ({ name: slug, kind, group, status, delivery, description }))
// The text is written as one file, DESIGN.md, with the component reference at its end.
const HERE = 'With this CLI, "this file" is the sections that "88os list" names, the component reference is "88os docs <Name>", and "88os check" finds brand mistakes.'
const sections = [
  ...parseSections(design).map(({ title, markdown }) => {
    const slug = slugify(title)
    return { slug, title, markdown: [`## ${title}`, markdown.trim(), ...(slug === 'overview' ? [HERE] : [])].join('\n\n') }
  }),
  { slug: 'tokens', title: 'Tokens', markdown: tokenSection() },
]
const tokens = TOKEN_GROUPS.flatMap((group) => group.tokens.map(({ name, value, light, media }) => ({ name, value, ...(light && { light }), ...(media.length && { media }) })))

await mkdir(out, { recursive: true })
await writeFile(new URL('docs.json', out), JSON.stringify({ version, components, templates, sections, tokens, rules: STYLE_RULES }))
console.log(`data: ${components.length} components, ${templates.length} templates, ${sections.length} sections, ${tokens.length} tokens`)
