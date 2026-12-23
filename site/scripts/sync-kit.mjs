// Copies the brand kit into the site: the same files that "shadcn add" installs, and the public /kit and /r files.
import { cpSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { registry } from '../../scripts/build-registry.mjs'

const root = fileURLToPath(new URL('../..', import.meta.url))

/** In .gitignore, and emptied before each copy. */
export const COPIES = ['88os', 'components/88os', 'public/kit', 'public/r']

export function syncKit(site) {
  for (const folder of COPIES) rmSync(join(site, folder), { recursive: true, force: true })
  for (const { path, target } of registry.items[0].files) {
    cpSync(join(root, path), join(site, target.replace(/^~\//, '').replace(/^@components\//, 'components/')))
  }
  for (const folder of ['kit', 'r']) cpSync(join(root, folder), join(site, 'public', folder), { recursive: true })
}

if (import.meta.main) syncKit(join(root, 'site'))
