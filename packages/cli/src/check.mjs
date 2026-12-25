import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join, relative, resolve } from 'node:path'
import { blankComments, checkSource } from './check-rules.mjs'
import { DATA } from './data.mjs'

export const EXTENSIONS = new Set(['.css', '.scss', '.less', '.html', '.js', '.jsx', '.mjs', '.ts', '.tsx', '.mts', '.mdx', '.vue', '.svelte', '.astro'])
const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', 'out', 'coverage'])
const USES_CORE = /\bfrom\s*["']@88os\/core(?:\/[\w-]+)?["']/
const LOADS_STYLES = /@88os\/core\/styles\.css/

function listFiles(path) {
  if (statSync(path).isFile()) return EXTENSIONS.has(extname(path)) ? [path] : []
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory() && (entry.name.startsWith('.') || SKIP_DIRS.has(entry.name))) return []
    return entry.isDirectory() || entry.isFile() ? listFiles(join(path, entry.name)) : []
  })
}

export const findingLine = (file, { line, level, rule, message }) => `${file}:${line}  ${level}  ${rule}  ${message}`

/** Prints what it finds under the paths, and returns the exit code. */
export function check(paths, cwd, print) {
  const targets = (paths.length ? paths : ['.']).map((path) => ({ path, full: resolve(cwd, path) }))
  for (const { path } of targets.filter(({ full }) => !existsSync(full))) print(`not found: ${path}`)
  const files = targets.filter(({ full }) => existsSync(full)).flatMap(({ full }) => listFiles(full))
  if (!files.length) print(`nothing to check: only ${[...EXTENSIONS].join(' ')} files are read`)

  const count = { error: 0, warn: 0, allowed: 0 }
  const report = (file, finding) => {
    count[finding.level]++
    print(findingLine(relative(cwd, file), finding))
  }
  let firstUse
  let stylesLoaded = false
  for (const file of files) {
    const text = readFileSync(file, 'utf8')
    checkSource(file, text).forEach((finding) => report(file, finding))
    const code = blankComments(text)
    stylesLoaded ||= LOADS_STYLES.test(code)
    const use = firstUse ? -1 : code.search(USES_CORE)
    if (use >= 0) firstUse = { file, line: code.slice(0, use).split('\n').length }
  }
  // A scan of some paths cannot see every import of the project. "" is the current folder, however it is written.
  const whole = targets.some(({ full }) => relative(cwd, full) === '')
  if (whole && firstUse && !stylesLoaded) {
    report(firstUse.file, { line: firstUse.line, level: 'error', rule: 'styles-not-loaded', message: 'no file imports @88os/core/styles.css: add it once in the root layout (this line is only the first use of the package)' })
  }

  print(`88os check ${DATA.version}: ${files.length} files, ${count.error} errors, ${count.warn} warnings, ${count.allowed} os-allow`)
  return count.error || !files.length ? 1 : 0
}
