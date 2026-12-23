// Copies the brand kit into the site: the same files that "shadcn add" installs, and the public /kit and /r files.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { registry } from '../../scripts/build-registry.mjs'
import { translateMarkup } from '../lib/translate-markup.ts'

const root = fileURLToPath(new URL('../..', import.meta.url))

/** In .gitignore, and emptied before each copy. */
export const COPIES = ['88os', 'components/88os', 'public/kit', 'public/r']

export function syncKit(site) {
  for (const folder of COPIES) rmSync(join(site, folder), { recursive: true, force: true })
  for (const { path, target } of registry.items[0].files) {
    cpSync(join(root, path), join(site, target.replace(/^~\//, '').replace(/^@components\//, 'components/')))
  }
  for (const folder of ['kit', 'r']) cpSync(join(root, folder), join(site, 'public', folder), { recursive: true })
  for (const locale of ['vi', 'zh']) writeTemplatePreviews(site, locale)
}

/** The same fonts as html:lang(zh) in app/globals.css, for the same reason. */
const CHINESE_MONO = '<style>:root { --os-font-mono: "IBM Plex Mono", "PingFang SC", "Microsoft YaHei", monospace; }</style>'

/** For the templates page. Inside public/kit, because a template loads its CSS and scripts from "../". */
function writeTemplatePreviews(site, locale) {
  const texts = JSON.parse(readFileSync(join(root, `site/messages/kit.${locale}.json`), 'utf8'))
  const folder = join(site, `public/kit/preview-${locale}`)
  mkdirSync(folder)
  for (const name of readdirSync(join(root, 'kit/templates'))) {
    let html = readFileSync(join(root, 'kit/templates', name), 'utf8').replace('<html lang="en">', `<html lang="${locale}">`)
    if (locale === 'zh') html = html.replace('</head>', `${CHINESE_MONO}\n</head>`)
    writeFileSync(join(folder, name), translateMarkup(html, (text) => texts[text] ?? text))
  }
}

if (import.meta.main) syncKit(join(root, 'site'))
