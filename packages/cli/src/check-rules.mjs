// The brand rules for a project that uses @88os/core. Each one reads a line; checkSource reads a file.
import { DATA } from './data.mjs'

const TOKENS = new Set(DATA.tokens.map(({ name }) => name))
const COLORS = DATA.tokens.map(({ value }) => value).filter((value) => /^#[\da-f]{6}$/i.test(value))

const isStylesheet = (path) => /\.(?:css|scss|less)$/.test(path)
// "image/*" and "./app/**/*.tsx" are not comment openers.
const COMMENT = /(?<![\w"'`*.])\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g
export const blankComments = (text) => text.replace(COMMENT, (comment) => comment.replace(/[^\n]/g, ' '))

// A hex value sits after a quote, bracket, colon, comma or another CSS value; "#add" in a selector or "Issue #123" does not.
const HEX = /(?:["'`[(:,=_]|\b(?:solid|dashed|dotted|inset)|\d(?:px|rem|em|%)?)\s*#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})\b/i
const HEX_ON_ITS_OWN_LINE = /^\s*#[\da-f]{3,8}(?=\s*[\d;)])/i
const HEX_LOOKALIKE = /(?:\b(?:href|to|for|hash)\s*[=!:]+\s*[{"'`]+|url\(["']?|\b(?:querySelector|querySelectorAll|closest|matches|\$)\(["'`])#[\w-]+/gi
const TICKET_NUMBER = /(?<!\[)#(?!(\d)\1+\b)\d{3,4}\b/g // '#3210', but not '#333'
const COLOR_FUNCTION = /(?:\b|_)(?:rgba?|hsla?|hwb|oklch|oklab|lch|lab)\(\s*[\d.]/i
const NAMED_COLOR = /(?<![\w-])(?:color|background(?:-?color)?|border-?color|fill|stroke)["']?\s*[:=][\s"'`{]*(?:white|black|gr[ae]y|silver|red|orange|yellow|gold|lime|green|teal|cyan|blue|navy|indigo|violet|purple|magenta|pink|brown)(?![\w-])/i
// Browser and Telegram chrome cannot read CSS variables, so the hex value of a token is right there.
const NEEDS_LITERAL = /theme-?color|background_color|set(?:Header|Background|BottomBar)Color/i
const PALETTE = /\b(?:bg|text|border(?:-[xytrblse])?|ring|ring-offset|inset-ring|fill|stroke|from|via|to|divide|outline|decoration|shadow|inset-shadow|accent|caret|placeholder)-(?:(?:slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|[1-9]00|950)|white|black)(?![\w-])/
// One-off callbacks such as requestAnimationFrame(() => ref.current.focus()) are not animation; a named callback is a loop.
const SCRIPTED_MOTION = /\bgsap\.(?:to|from|fromTo|timeline)\(|\brequestAnimationFrame\(\s*[\w.]+\s*\)/

function hasRawColor(line, path) {
  if (isStylesheet(path)) {
    if (HEX_ON_ITS_OWN_LINE.test(line)) return true
  } else {
    line = line.replace(TICKET_NUMBER, '')
    if (NEEDS_LITERAL.test(line)) for (const color of COLORS) line = line.replaceAll(color, '')
  }
  return COLOR_FUNCTION.test(line) || NAMED_COLOR.test(line) || HEX.test(line.replace(HEX_LOOKALIKE, ''))
}

// An invented variable fails silently in the browser. "var(--os-status-" + kind ends in a hyphen and is left alone.
const unknownToken = (line) => [...line.matchAll(/(?:var\(\s*|-\()(--os-[\w-]+)\s*[,)]/g)]
  .map(([, name]) => name).find((name) => !TOKENS.has(name) && !name.endsWith('-'))

const hasLargeRadius = (line) => [...line.matchAll(/border[\w-]*radius["']?\s*:\s*([^;},]+)|\brounded(?:-[a-z]{1,2})?-\[([^\]]+)\]/gi)]
  .some(([, css, utility]) => [...(css ?? utility).matchAll(/([\d.]+)(px|rem|%)?/g)].some(([, number, unit]) => {
    const px = unit === '%' ? 0 : Number(number) * (unit === 'rem' ? 16 : 1)
    return px > 8 && px < 999 // 999+ is a deliberate circle or pill
  }))

const LINE_RULES = [
  ['raw-color', 'error', 'use an --os-* token', hasRawColor],
  ['unknown-name', 'error', 'is not an 88OS token: see "88os docs tokens"', unknownToken],
  ['tailwind-palette', 'error', 'use an --os-* token', (line) => PALETTE.test(line)],
  ['gradient', 'warn', 'gradients are not part of the brand', (line) =>
    !/mask/.test(line) && /\b(?:linear|radial|conic)-gradient\(|\bbg-(?:gradient|linear|radial|conic)-/.test(line)],
  ['radius', 'warn', 'corners are 4px or 8px', hasLargeRadius],
  ['effect', 'warn', 'depth comes from surfaces and borders, not shadow or blur', (line) =>
    /\bshadow-(?:md|lg|xl|2xl)\b|\bbackdrop-(?:blur|filter)/.test(line)],
  ['transition-all', 'warn', 'name the properties that change', (line) =>
    /\btransition(?:-?property)?["']?\s*:\s*["'`]?all\b|\btransition-all\b/i.test(line)],
]

/** Returns [{ line, level: 'error' | 'warn' | 'allowed', rule, message }]. */
export function checkSource(path, text) {
  const source = text.split('\n')
  const lines = blankComments(text).split('\n')
  const findings = []
  const report = (index, rule, level, message) => {
    const reason = source[index].match(/os-allow:\s*([\p{L}\d][^*<}]*)/u)?.[1]
    findings.push({ line: index + 1, rule, level: reason ? 'allowed' : level, message: reason?.trim() ?? message })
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
    report(motion, 'reduced-motion', 'error', 'stop it when the person asks for reduced motion')
  }
  return findings
}
