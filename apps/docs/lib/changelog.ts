import { readFile } from 'node:fs/promises'

const PACKAGES = ['core', 'cli']

export type Release = { version: string, markdown: string }

/** One list from the CHANGELOG of both packages. A change of one package alone names it. */
export function mergeChangelogs(files: Record<string, string>): Release[] {
  const releases = new Map<string, Map<string, string[]>>()
  for (const [name, text] of Object.entries(files)) {
    for (const section of text.replaceAll('\r\n', '\n').split(/^## /m).slice(1)) {
      const version = section.slice(0, section.indexOf('\n')).trim()
      const changes = releases.get(version) ?? new Map<string, string[]>()
      for (const [, change] of section.matchAll(/^- (.+(?:\n(?!\n|- |#).+)*)/gm)) changes.set(change, [...(changes.get(change) ?? []), name])
      releases.set(version, changes)
    }
  }
  const all = Object.keys(files).length
  return [...releases]
    .sort(([a], [b]) => b.localeCompare(a, 'en', { numeric: true }))
    .map(([version, changes]) => ({
      version,
      markdown: [...changes].map(([change, names]) => `- ${change}${names.length < all ? ` *(${names.map((name) => `@88os/${name}`).join(', ')})*` : ''}`).join('\n'),
    }))
}

// The pages are built from the folder of the app, so the path is from there.
export const readReleases = async () => mergeChangelogs(Object.fromEntries(await Promise.all(PACKAGES.map(async (name) => [name, await readFile(`../../packages/${name}/CHANGELOG.md`, 'utf8')]))))
