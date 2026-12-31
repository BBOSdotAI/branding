// The brand rules for a project that uses @88os/core. Each one reads a line; checkSource reads a file.
import { DATA } from './data.mjs'

const TOKENS = new Set(DATA.tokens.map(({ name }) => name))
const COLORS = DATA.tokens.flatMap(({ value, light }) => [value, light]).filter((value) => /^#[\da-f]{6}$/i.test(value))
// The look comes from the tokens, so that a new foundation brings its own limits.
const values = (prefix) => DATA.tokens.filter(({ name }) => name.startsWith(prefix)).map(({ value }) => value)
const PILL = parseFloat(DATA.tokens.find(({ name }) => name === '--os-radius-full').value)
const RADII = values('--os-radius').map(parseFloat).filter((px) => px < PILL).sort((a, b) => a - b)
const GRID = Math.min(...values('--os-space-').map(parseFloat))
// A token that only points at another one names no font.
const FONTS = values('--os-font-').flatMap((value) => value.match(/"([^"]+)"/)?.[1].toLowerCase() ?? [])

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
const NAMES = 'white|black|gr[ae]y|silver|red|orange|yellow|gold|lime|green|teal|cyan|blue|navy|indigo|violet|purple|magenta|pink|brown'
const NAMED_COLOR = new RegExp(`(?<![\\w-])(?:color|background(?:-?color)?|border-?color|fill|stroke)["']?\\s*[:=][\\s"'\`{]*(?:${NAMES})(?![\\w-])`, 'i')
// In a shorthand the colour follows the line style, which keeps "border: theme.red" out.
const NAMED_LINE_COLOR = new RegExp(`(?<![\\w-])(?:border(?:-?(?:top|right|bottom|left))?|outline)["']?\\s*:\\s*["'\`]?[^;"'\`{}]*?\\b(?:solid|dashed|dotted|double)\\s+(?:${NAMES})(?![\\w-])`, 'i')
// With the narrow-screen values, which data/ keeps beside the default: "@media (...): 32px".
const TYPE_SIZES = new Set(DATA.tokens.filter(({ name }) => name.startsWith('--os-size-'))
  .flatMap(({ value, media = [] }) => [value, ...media].map((text) => Number(text.match(/([\d.]+)px$/)?.[1]))))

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
  return COLOR_FUNCTION.test(line) || NAMED_COLOR.test(line) || NAMED_LINE_COLOR.test(line) || HEX.test(line.replace(HEX_LOOKALIKE, ''))
}

// An invented variable fails silently in the browser. "var(--os-status-" + kind ends in a hyphen and is left alone.
const unknownToken = (line) => [...line.matchAll(/(?:var\(\s*|-\()(--os-[\w-]+)\s*[,)]/g)]
  .map(([, name]) => name).find((name) => !TOKENS.has(name) && !name.endsWith('-'))

const hasLargeRadius = (line) => [...line.matchAll(/border[\w-]*radius["']?\s*:\s*([^;},]+)|\brounded(?:-[a-z]{1,2})?-\[([^\]]+)\]/gi)]
  .some(([, css, utility]) => [...(css ?? utility).matchAll(/([\d.]+)(px|rem|%)?/g)].some(([, number, unit]) => {
    const px = unit === '%' ? 0 : Number(number) * (unit === 'rem' ? 16 : 1)
    return px > RADII.at(-1) && px < PILL
  }))

const SHADOW = /\b(?:box|text)-?shadow["']?\s*[:=]\s*["'`{]*([^;"'`}]+)|\bshadow-\[([^\]]+)\]/gi
const LENGTH = /^-?(?:\d*\.)?\d+(?:px|rem|em)?$/

// A ring or a sharp inset line draws a border; a blur, or an offset outside the box, casts a shadow.
function castsShadow(line) {
  return [...line.matchAll(SHADOW)].some(([, css, utility]) => {
    let value = css ?? utility.replaceAll('_', ' ')
    while (/\([^()]*\)/.test(value)) value = value.replace(/[\w-]*\([^()]*\)/g, ' ')
    return value.split(',').some((layer) => {
      const words = layer.trim().split(/\s+/)
      const [x, y, blur = 0] = words.filter((word) => LENGTH.test(word)).map(parseFloat)
      return y !== undefined && (blur > 0 || (!words.includes('inset') && (x !== 0 || y !== 0)))
    })
  })
}

const BRAND_FONTS = new Set([...FONTS, 'var', 'inherit', 'initial', 'unset', 'revert', 'revert-layer'])
// The first family of a declaration. A JavaScript expression, with no quote after fontFamily, is not a literal.
const FONT_FAMILY = /(?:\bfont-family\s*:|\bfont-?family["']?\s*[:=](?=\s*\{?\s*["'`]))[\s{"'`]*([a-z-][\w -]*?)\s*(?=[,;!"'`}<(]|$)/i
const FONT_SHORTHAND = /(?<![-\w])font\s*[:=]\s*["'`]?[^;"'`{}]*?\d(?:px|rem|em|pt|%)(?:\s*\/\s*[\d.]+(?:px|rem|em|%)?)?\s+["']?([a-z-][\w -]*?)\s*(?=[,;!"'`}<(]|$)/i

const foreignFont = (line) => [FONT_FAMILY, FONT_SHORTHAND]
  .map((pattern) => line.match(pattern)?.[1]).find((family) => family && !BRAND_FONTS.has(family.toLowerCase()))

// The value of a declaration ends before a comma or a quote: the next property of a JavaScript style starts there.
const SPACING = /(?<![\w-])(?:(?:margin|padding)(?:-?(?:top|right|bottom|left|block|inline)(?:-?(?:start|end))?)?|(?:row-?|column-?)?gap)["']?\s*:\s*["'`]?([^;{}"'`,]+)/gi
const UTILITY_SPACING = /(?<![\w-])-?(?:[pm][trblxyse]?|gap(?:-[xy])?|space-[xy])-\[([^\]]+)\]/g
const TYPE_SIZE = [
  /(?<![\w-])font-?size["']?\s*[:=]\s*["'`]?\s*((?:\d*\.)?\d+(?:px|rem))(?![\w-])/gi,
  /(?<![\w-])font["']?\s*[:=]\s*["'`]?[^;"'`{}()]*?(?<![\w.])((?:\d*\.)?\d+(?:px|rem))(?![\w-])/gi,
  /(?<![\w-])text-\[((?:\d*\.)?\d+(?:px|rem))\]/g,
]

// What var(), calc(), max() and the like hold is not a size written by hand.
function withoutMath(line) {
  const call = /\b(?:var|calc|min|max|clamp|env)\([^()]*\)/g
  while (line.search(call) >= 0) line = line.replace(call, ' ')
  return line
}

const pixels = (length) => parseFloat(length) * (length.endsWith('rem') ? 16 : 1)

// 1px and 2px are hairlines.
// shortcut: a unitless number in a React style is px too but is not read, `gap: 13` can be plain data.
function offGrid(line) {
  const css = withoutMath(line)
  return [...css.matchAll(SPACING), ...css.matchAll(UTILITY_SPACING)]
    .flatMap(([, value]) => value.match(/(?<![a-z\d.])(?:\d*\.)?\d+(?:px|rem)(?![a-z\d-])/gi) ?? [])
    .find((length) => pixels(length) > 2 && pixels(length) % GRID !== 0)
}

const offScale = (line) => TYPE_SIZE.flatMap((pattern) => [...line.matchAll(pattern)])
  .map(([, length]) => length).find((length) => !TYPE_SIZES.has(pixels(length)))

const LINE_RULES = [
  ['raw-color', 'error', 'use an --os-* token', hasRawColor],
  ['unknown-name', 'error', 'is not an 88OS token: see "88os docs tokens"', unknownToken],
  ['tailwind-palette', 'error', 'use an --os-* token', (line) => PALETTE.test(line)],
  !DATA.rules.gradient && ['gradient', 'warn', 'gradients are not part of the brand', (line) =>
    !/mask/.test(line) && /\b(?:linear|radial|conic)-gradient\(|\bbg-(?:gradient|linear|radial|conic)-/.test(line)],
  ['radius', 'warn', `corners are ${RADII.map((px) => `${px}px`).join(' or ')}; a pill is ${PILL}px, a dot or avatar 50%`, hasLargeRadius],
  ['font', 'warn', 'is not an 88OS font: use --os-font-sans, --os-font-display or --os-font-mono', foreignFont],
  !DATA.rules.shadow && ['effect', 'warn', 'depth comes from --os-shadow-card and --os-shadow-overlay, not from a shadow of your own or a blur', (line) =>
    /\bshadow-(?:xs|sm|md|lg|xl|2xl)\b|\bdrop-shadow(?:\(|-(?!none))|\bbackdrop-(?:blur|filter)/.test(line) || castsShadow(line)],
  ['off-grid-space', 'warn', `is off the ${GRID}px grid: use an --os-space-* token`, offGrid],
  ['off-scale-type', 'warn', 'is not an 88OS type size: use an --os-size-* token', offScale],
  ['transition-all', 'warn', 'name the properties that change', (line) =>
    /\btransition(?:-?property)?["']?\s*:\s*["'`]?all\b|\btransition-all\b/i.test(line)],
].filter(Boolean)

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
