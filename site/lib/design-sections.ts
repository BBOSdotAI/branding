import { slugify } from './kit-examples.ts'

/** The "##" sections of DESIGN.md. The front matter and the title above the first one are left out. */
export const parseSections = (design: string) => design.split(/^## /m).slice(1).map((section) => {
  const end = section.indexOf('\n')
  const title = section.slice(0, end)
  return { slug: slugify(title), title, markdown: section.slice(end + 1) }
})

export const installCommands = (design: string) => [...new Set(design.match(/npx shadcn@\S+ add https:\S+ --yes --overwrite/g))]

/** The only table that ends with the name of an icon. */
export const iconRows = (design: string) => [...design.matchAll(/^\| (.+) \| `([A-Z]\w*)` \|$/gm)]
  .map(([, meaning, name]) => ({ meaning, name }))
