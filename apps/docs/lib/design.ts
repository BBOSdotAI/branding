import { readFile } from 'node:fs/promises'

/** "Elevation & Depth" is "elevation-depth", as the address of the page. */
export const slugify = (title: string) => title.toLowerCase().replaceAll("'", '').replace(/[^a-z0-9]+/g, '-')

/** The "##" sections of content/design.*.md. In a translation the title ends with a mark, left out here. */
export const parseSections = (design: string) => design.replaceAll('\r\n', '\n').split(/^## /m).slice(1).map((section) => {
  const end = section.indexOf('\n')
  return { title: section.slice(0, end).replace(/ <!--.*-->$/, ''), markdown: section.slice(end + 1) }
})

/** The only table whose last column is the name of an icon. */
export const iconRows = (design: string) => [...design.replaceAll('\r\n', '\n').matchAll(/^\| (.+) \| `([A-Z]\w*)` \|$/gm)]
  .map(([, meaning, name]) => ({ meaning, name }))

// The pages are built from the folder of the app, so the path is from there.
export const readDesign = (locale: string) => readFile(`content/design.${locale}.md`, 'utf8')

/** The slugs come from the English titles: they are the same in every language. */
export async function designSection(locale: string, slug: string) {
  const index = parseSections(await readDesign('en')).findIndex(({ title }) => slugify(title) === slug)
  return parseSections(await readDesign(locale))[index]
}
