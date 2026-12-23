#!/usr/bin/env node
// Finds 88OS brand violations. Usage: node 88os/check-brand.mjs [path...]
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, dirname, extname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export const KIT_VERSION = '1.2.0'

const SELF = fileURLToPath(import.meta.url)
const KIT_DIR = dirname(SELF)
const EXTENSIONS = new Set(['.css', '.scss', '.less', '.html', '.js', '.jsx', '.mjs', '.ts', '.tsx', '.mts', '.mdx', '.vue', '.svelte', '.astro'])
const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', 'out', 'coverage'])
const TOKENS_CSS = readFileSync(join(KIT_DIR, 'tokens.css'), 'utf8')
const KIT_COLORS = TOKENS_CSS.match(/#[\da-f]{6}\b/gi)
const KIT_TOKENS = new Set(TOKENS_CSS.match(/--os-[\w-]+(?=:)/g))
const KIT_CSS = readdirSync(join(KIT_DIR, 'styles')).map((name) => readFileSync(join(KIT_DIR, 'styles', name), 'utf8')).join('')
const KIT_CLASSES = new Set(KIT_CSS.match(/(?<=\.)os-[\w-]+/g))
const KIT_VALUES = new Set(KIT_CSS.match(/os-[\w-]+\[data-\w+="\w+"\]/g)) // os-badge[data-status="done"]

const PARTICLES = readFileSync(join(KIT_DIR, 'particle-field.js'), 'utf8').match(/(?<=^ {2})\w+(?=\(i, n, t, w, h\))/gm)

const isStylesheet = (path) => /\.(?:css|scss|less)$/.test(path)
// "image/*" and "./app/**/*.tsx" are not comment openers.
const COMMENT = /(?<![\w"'`*.])\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g

// A hex value sits after a quote, bracket, colon, comma or another CSS value; "#add" in a selector or "Issue #123" does not.
const HEX = /(?:["'`[(:,=_]|\b(?:solid|dashed|dotted|inset)|\d(?:px|rem|em|%)?)\s*#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})\b/i
const HEX_ON_ITS_OWN_LINE = /^\s*#[\da-f]{3,8}(?=\s*[\d;)])/i
const HEX_LOOKALIKE = /(?:\b(?:href|to|for|hash)\s*[=!:]+\s*[{"'`]+|url\(["']?|\b(?:querySelector|querySelectorAll|closest|matches|\$)\(["'`])#[\w-]+/gi
const TICKET_NUMBER = /(?<!\[)#(?!(\d)\1+\b)\d{3,4}\b/g // '#3210', but not '#333'
const COLOR_FUNCTION = /(?:\b|_)(?:rgba?|hsla?|hwb|oklch|oklab|lch|lab)\(\s*[\d.]/i
const NAMED_COLOR = /(?<![\w-])(?:color|background(?:-?color)?|border-?color|fill|stroke)["']?\s*[:=][\s"'`{]*(?:white|black|gr[ae]y|silver|red|orange|yellow|gold|lime|green|teal|cyan|blue|navy|indigo|violet|purple|magenta|pink|brown)(?![\w-])/i
// Browser and Telegram chrome cannot read CSS variables, so kit hex values are right there.
const NEEDS_LITERAL = /theme-?color|background_color|set(?:Header|Background|BottomBar)Color/i
// shadcn's own theme block: shadcn.css overrides these names, so their values never render.
const SHADCN_VARIABLE = /^\s*--(?:background|foreground|card|popover|primary|secondary|muted|accent|destructive|border|input|ring|chart-\d|sidebar)(?:-(?:foreground|primary|accent|border|ring))*\s*:/

const UTILITY = '\\b(?:bg|text|border(?:-[xytrblse])?|ring|ring-offset|inset-ring|fill|stroke|from|via|to|divide|outline|decoration|shadow|inset-shadow|accent|caret|placeholder)-'
const KIT_UTILITY = new RegExp(`${UTILITY}(os-[\\w-]+)`, 'g')
const PALETTE = new RegExp(`${UTILITY}(?:(?:slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|[1-9]00|950)|white|black)(?![\\w-])`)
// One-off callbacks such as requestAnimationFrame(() => ref.current.focus()) are not animation; a named callback is a loop.
const SCRIPTED_MOTION = /\bgsap\.(?:to|from|fromTo|timeline)\(|\brequestAnimationFrame\(\s*[\w.]+\s*\)/

const LINE_RULES = [
  ['raw-color', 'error', 'use an --os-* token', hasRawColor],
  ['unknown-name', 'error', 'is not in the kit (os-* names are reserved for it)', findUnknownName],
  ['unknown-value', 'error', 'is not a value the kit styles: see the tables in DESIGN.md', findUnknownValue],
  ['tailwind-palette', 'error', 'use a kit colour such as bg-os-surface', (line) => PALETTE.test(line)],
  ['gradient', 'warn', 'gradients are not part of the brand', (line) =>
    !/mask/.test(line) && /\b(?:linear|radial|conic)-gradient\(|\bbg-(?:gradient|linear|radial|conic)-/.test(line)],
  ['radius', 'warn', 'corners are 4px or 8px', hasLargeRadius],
  ['effect', 'warn', 'depth comes from surfaces and borders, not shadow or blur', (line) =>
    /\bshadow-(?:md|lg|xl|2xl)\b|\bbackdrop-(?:blur|filter)/.test(line)],
  ['transition-all', 'warn', 'name the properties that change', (line) =>
    /\btransition(?:-?property)?["']?\s*:\s*["'`]?all\b|\btransition-all\b/i.test(line)],
]

function hasRawColor(line, path) {
  if (isStylesheet(path)) {
    if (SHADCN_VARIABLE.test(line)) return false
    if (HEX_ON_ITS_OWN_LINE.test(line)) return true
  } else {
    line = line.replace(TICKET_NUMBER, '')
    if (NEEDS_LITERAL.test(line)) for (const color of KIT_COLORS) line = line.replaceAll(color, '')
  }
  return COLOR_FUNCTION.test(line) || NAMED_COLOR.test(line) || HEX.test(line.replace(HEX_LOOKALIKE, ''))
}

/** Invented names fail silently in the browser, so they are reported here. */
function findUnknownName(line) {
  const all = (pattern) => [...line.matchAll(pattern)].map(([, name]) => name)
  const tokens = [...all(/(?:var\(\s*|-\()(--os-[\w-]+)\s*[,)]/g), ...all(KIT_UTILITY).map((name) => `--${name}`)]
  const inClassAttribute = all(/class(?:Name)?=[{(\w]*["'`]([^"'`]*)/g).flatMap((value) => value.split(/\s+/)).filter((name) => /^os-[\w-]+$/.test(name))
  // Elsewhere only names that extend a kit class count: "os-card-active" is a mistake, "os-locale" may be a package.
  const extended = /\bfrom\s*["']|\b(?:import|require)\b/.test(line) ? []
    : all(/(?<=["'`\s])(os-[\w-]+)(?=["'`\s])/g).filter((name) => [...KIT_CLASSES].some((known) => name.startsWith(`${known}-`)))
  const unknown = [...tokens.filter((name) => !KIT_TOKENS.has(name)), ...[...inClassAttribute, ...extended].filter((name) => !KIT_CLASSES.has(name))]
  return unknown.find((name) => !name.endsWith('-')) // "os-btn-" + kind
}

function findUnknownValue(line) {
  const particle = line.match(/\bdata-particle="([^"{}]*)"/)
  if (particle && !PARTICLES.includes(particle[1])) return particle[0]
  const owners = { status: ['os-badge'], priority: ['os-priority'], state: ['os-node', 'os-agent-state'], role: ['os-agent'], pattern: ['os-pattern'] }
  // Per tag: a table row or tab around a kit element has data-state values of its own.
  return line.split('<').flatMap((tag) => [...tag.matchAll(/\bdata-(status|priority|state|role|pattern)="[^"{}]*"/g)]
    .filter(([attribute, name]) => owners[name].some((owner) => new RegExp(`["'\\s]${owner}["'\\s]`).test(tag) && !KIT_VALUES.has(`${owner}[${attribute}]`))))[0]?.[0]
}

function hasLargeRadius(line) {
  const values = [...line.matchAll(/border[\w-]*radius["']?\s*:\s*([^;},]+)|\brounded(?:-[a-z]{1,2})?-\[([^\]]+)\]/gi)]
  return values.some(([, css, utility]) =>
    [...(css ?? utility).matchAll(/([\d.]+)(px|rem|%)?/g)].some(([, number, unit]) => {
      const px = unit === '%' ? 0 : Number(number) * (unit === 'rem' ? 16 : 1)
      return px > 8 && px < 999 // 999+ is a deliberate circle or pill
    }))
}

const blankComments = (text) => text.replace(COMMENT, (comment) => comment.replace(/[^\n]/g, ' '))

/** Returns [{ line, level: 'error' | 'warn' | 'allowed', rule, message }]. */
export function checkSource(path, text) {
  const vendored = path.replaceAll('\\', '/').includes('components/ui/')
  const source = text.split('\n')
  const lines = blankComments(text).split('\n')
  const findings = []
  const report = (index, rule, level, message) => {
    const reason = source[index].match(/os-allow:\s*([\p{L}\d][^*<}]*)/u)?.[1]
    if (reason) level = 'allowed'
    else if (vendored) level = level === 'error' ? 'warn' : null
    if (level) findings.push({ line: index + 1, rule, level, message: reason?.trim() ?? message })
  }

  lines.forEach((line, index) => {
    if (/os-allow(?!:\s*[\p{L}\d])/u.test(source[index])) report(index, 'os-allow-reason', 'error', 'write os-allow: <reason>')
    if (/^\s*\/\//.test(line)) return
    for (const [rule, level, message, matches] of LINE_RULES) {
      const match = matches(line, path) // true, or the text at fault
      if (match) report(index, rule, level, match === true ? message : `${match} ${message}`)
    }
  })

  const motion = lines.findIndex((line) => SCRIPTED_MOTION.test(line))
  if (motion >= 0 && !/prefers-reduced-motion|useReducedMotion/.test(text)) {
    report(motion, 'reduced-motion', 'error', 'handle prefers-reduced-motion or use the kit helpers')
  }
  return findings
}

/** What a project uses from the kit, and the file that must be loaded for it to work. */
const NEEDS = {
  'tokens.css': (text) => text.search(/var\(--os-/),
  '88os.css': (text) => text.search(new RegExp(`["'\`\\s](?:${[...KIT_CLASSES].join('|')})(?=["'\`\\s])|components/88os`)),
  'particle-field.js': (text) => text.search(/\bdata-particle=/),
  'shadcn.css': (text, path) => {
    const utility = text.search(KIT_UTILITY)
    if (utility >= 0 || !isStylesheet(path)) return utility
    const raw = text.split('\n').find((line) => SHADCN_VARIABLE.test(line) && (COLOR_FUNCTION.test(line) || HEX.test(line)))
    return raw ? text.indexOf(raw) : -1
  },
}

function listFiles(path) {
  if (statSync(path).isFile()) return EXTENSIONS.has(extname(path)) ? [path] : []
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory() && (entry.name.startsWith('.') || SKIP_DIRS.has(entry.name))) return []
    return entry.isDirectory() || entry.isFile() ? listFiles(join(path, entry.name)) : []
  })
}

function main(args) {
  const targets = args.length ? args : ['.']
  const missing = targets.filter((path) => !existsSync(path))
  for (const path of missing) console.log(`not found: ${path}`)

  // relative() ignores case on Windows, where c:\ and C:\ are the same drive.
  const isFile = (path, other) => relative(path, other) === ''
  const inKit = (path) => !/^(?:\.\.|[a-z]:)/i.test(relative(KIT_DIR, path))
  const files = targets.filter((path) => !missing.includes(path)).flatMap((path) => listFiles(resolve(path)))
    .filter((path) => !isFile(path, SELF) && !isFile(path, join(KIT_DIR, 'tokens.css')) && (args.length || !inKit(path)))
  if (!files.length) console.log(`nothing to check: the kit folder is skipped, and only ${[...EXTENSIONS].join(' ')} files are read`)

  const count = { error: 0, warn: 0, allowed: 0 }
  const print = (path, { line, level, rule, message }) => {
    count[level]++
    console.log(`${relative('.', path)}:${line}  ${level}  ${rule}  ${message}`)
  }

  const firstUse = {}
  const loaded = new Set()
  for (const path of files) {
    const text = readFileSync(path, 'utf8')
    checkSource(path, text).forEach((finding) => print(path, finding))
    if (args.length) continue // a partial scan cannot see the project's imports
    const code = blankComments(text)
    for (const [file, findUse] of Object.entries(NEEDS)) {
      if (code.includes(`${basename(KIT_DIR)}/${file}`)) loaded.add(file)
      const use = firstUse[file] ? -1 : findUse(code, path)
      if (use >= 0) firstUse[file] = [path, code.slice(0, use + 1).split('\n').length]
    }
  }
  for (const [file, [path, line]] of Object.entries(firstUse)) {
    if (!loaded.has(file)) print(path, { line, level: 'error', rule: 'kit-not-loaded', message: `load ${basename(KIT_DIR)}/${file}` })
  }

  console.log(`88OS check ${KIT_VERSION}: ${files.length} files, ${count.error} errors, ${count.warn} warnings, ${count.allowed} os-allow`)
  return count.error || !files.length ? 1 : 0
}

// Compared by name: drive-letter casing on Windows makes full paths differ, which would skip the check silently.
if (process.argv[1] && basename(process.argv[1]) === basename(SELF)) process.exitCode = main(process.argv.slice(2))
