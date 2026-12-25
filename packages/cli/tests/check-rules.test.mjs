import assert from 'node:assert/strict'
import { test } from 'node:test'
import { checkSource } from '../src/check-rules.mjs'

const found = (path, text) => checkSource(path, text).map(({ level, rule }) => `${level}:${rule}`)

const bad = [
  ['a.css', '.x { color: #fff; }', 'error:raw-color'],
  ['a.css', '.x { border: 1px solid #303030; }', 'error:raw-color'],
  ['a.css', '.x { color: oklch(0.7 0.1 200); }', 'error:raw-color'],
  ['a.css', ':root { --brand: #00f; }', 'error:raw-color'],
  ['a.css', ':root {\n  --background: oklch(1 0 0);\n}', 'error:raw-color'],
  ['a.tsx', '<p className="text-[#D7FF6B]" />', 'error:raw-color'],
  ['a.tsx', "const c = 'rgba(0, 0, 0, 0.5)'", 'error:raw-color'],
  ['a.html', '<svg fill="#a3a3a3"></svg>', 'error:raw-color'],
  ['a.tsx', '<p className="shadow-[0_0_20px_#ff0000]" />', 'error:raw-color'],
  ['a.css', 'background: linear-gradient(\n  #667eea 0%,\n  #764ba2 100%\n);', 'error:raw-color'],
  ['a.css', 'background:\n    #ff0000;', 'error:raw-color'],
  ['a.css', '.x { color: red; }', 'error:raw-color'],
  ['a.tsx', "const c = '#333'", 'error:raw-color'],
  ['a.tsx', "export const viewport = { themeColor: '#ffaa00' }", 'error:raw-color'],
  ['a.tsx', '<input accept="image/*" /><p color="#ff0000" /> {/* note */}', 'error:raw-color'],
  ['a.tsx', '<p className="hover:bg-blue-500/20" />', 'error:tailwind-palette'],
  ['a.tsx', '<p className="bg-white text-black" />', 'error:tailwind-palette'],
  ['a.css', '.x { color: var(--os-accent); }', 'error:unknown-name'],
  ['a.css', '.x { color: var(--os-accent, var(--os-text)); }', 'error:unknown-name'],
  ['a.tsx', '<p className="bg-(--os-accent)" />', 'error:unknown-name'],
  ['a.js', "gsap.to('.x', { y: 0 })", 'error:reduced-motion'],
  ['a.js', 'requestAnimationFrame(tick)', 'error:reduced-motion'],
  ['a.css', '.x { color: #fff; } /* os-allow */', 'error:os-allow-reason'],
  ['a.tsx', '<p className="shadow-2xl" />', 'warn:effect'],
  ['a.css', '.x { backdrop-filter: blur(12px); }', 'warn:effect'],
  ['a.css', '.x { background: linear-gradient(red, blue); }', 'warn:gradient'],
  ['a.tsx', '<p className="bg-gradient-to-r" />', 'warn:gradient'],
  ['a.css', '.x { border-radius: 12px; }', 'warn:radius'],
  ['a.css', '.x { border-radius: 1rem 0 0 0; }', 'warn:radius'],
  ['a.tsx', '<p style={{ borderTopLeftRadius: 24 }} />', 'warn:radius'],
  ['a.tsx', '<p className="rounded-[20px]" />', 'warn:radius'],
  ['a.css', '.x { border-radius: 999px; }', 'warn:radius'],
  ['a.css', '.x { border-radius: 9999px; }', 'warn:radius'],
  ['a.css', '.x { box-shadow: 0 0 8px var(--os-text); }', 'warn:effect'],
  ['a.css', '.x { box-shadow: 0 0 0 1px var(--os-border), 0 4px 12px var(--os-bg); }', 'warn:effect'],
  ['a.css', '.x { box-shadow: 4px 4px 0 var(--os-text); }', 'warn:effect'],
  ['a.css', '.x { box-shadow: inset 0 0 12px var(--os-text); }', 'warn:effect'],
  ['a.css', '.x { text-shadow: 0 1px 2px var(--os-bg); }', 'warn:effect'],
  ['a.css', '.x { filter: drop-shadow(0 0 4px var(--os-text)); }', 'warn:effect'],
  ['a.tsx', "<p style={{ boxShadow: '0 0 24px var(--os-text)' }} />", 'warn:effect'],
  ['a.tsx', '<p className="shadow-sm" />', 'warn:effect'],
  ['a.tsx', '<p className="drop-shadow-lg" />', 'warn:effect'],
  ['a.tsx', '<p className="shadow-[0_0_20px_var(--os-text)]" />', 'warn:effect'],
  ['a.css', '.x { font-family: Arial; }', 'warn:font'],
  ['a.css', '.x { font-family: "Courier New", monospace; }', 'warn:font'],
  ['a.css', '.x { font-family: -apple-system, sans-serif; }', 'warn:font'],
  ['a.css', '.x { font: 600 14px/1.5 Roboto, sans-serif; }', 'warn:font'],
  ['a.tsx', "<p style={{ fontFamily: 'Georgia' }} />", 'warn:font'],
  ['a.html', '<text font-family="Arial">x</text>', 'warn:font'],
  ['a.js', "context.font = '14px Arial'", 'warn:font'],
  ['a.css', '.x { border: 1px solid red; }', 'error:raw-color'],
  ['a.css', '.x { outline: 2px dashed blue; }', 'error:raw-color'],
  ['a.tsx', "<p style={{ borderBottom: '1px solid white' }} />", 'error:raw-color'],
  ['a.css', '.x { transition: all 200ms; }', 'warn:transition-all'],
  ['a.tsx', "<p style={{ transition: 'all 0.2s' }} />", 'warn:transition-all'],
  ['a.tsx', '<p className="transition-all" />', 'warn:transition-all'],
  ['a.css', '.x { padding: 13px; }', 'warn:off-grid-space'],
  ['a.css', '.x { margin-inline-start: 0.8rem; }', 'warn:off-grid-space'],
  ['a.css', '.x { gap: 6px 8px; }', 'warn:off-grid-space'],
  ['a.css', '.x { margin: -13px auto; }', 'warn:off-grid-space'],
  ['a.tsx', "<p style={{ paddingTop: '10px' }} />", 'warn:off-grid-space'],
  ['a.tsx', "const s = create({ a: { rowGap: '10px' } })", 'warn:off-grid-space'],
  ['a.tsx', '<p className="p-[13px]" />', 'warn:off-grid-space'],
  ['a.tsx', '<p className="md:gap-x-[7px]" />', 'warn:off-grid-space'],
  ['a.css', '.x { font-size: 13px; }', 'warn:off-scale-type'],
  ['a.css', '.x { font: 600 15px/1.5 var(--os-font-sans); }', 'warn:off-scale-type'],
  ['a.tsx', "<p style={{ fontSize: '1.125rem' }} />", 'warn:off-scale-type'],
  ['a.tsx', '<p className="text-[13px]" />', 'warn:off-scale-type'],
]
for (const [path, text, expected] of bad) {
  test(`flags ${expected} in ${text}`, () => assert.ok(found(path, text).includes(expected), found(path, text).join()))
}

const good = [
  ['a.css', '.x { color: var(--os-text); padding: var(--os-space-4); }'],
  ['a.css', '.x { background: color-mix(in srgb, var(--os-black) 60%, transparent); }'],
  ['a.css', 'a:hover #add { color: var(--os-text); }'],
  ['a.css', '#fade,\n#added {'],
  ['a.html', '<a href="#add">Issue #123</a>'],
  ['a.html', '<use href="icons.svg#fade" /><rect fill="url(#abc)" />'],
  ['a.html', '&#8203;'],
  ['a.js', 'class A { #add() { return this.#add } }'],
  ['a.js', "document.querySelector('#fade')"],
  ['a.js', '// prefers-reduced-motion is handled here\nrequestAnimationFrame(tick)'],
  ['a.js', 'requestAnimationFrame(() => ref.current?.focus())'],
  ['a.js', 'node.style.color = `var(--os-status-${status})`'],
  ['a.tsx', '<p className="rounded-[8px] transition-colors bg-(--os-surface)" />'],
  ['a.css', '.x { border-radius: 50%; } .z { border-radius: 0.5rem; }'],
  ['a.css', '.x { mask-image: linear-gradient(black, transparent); }'],
  ['a.css', '/* #303030 is below 3:1 */'],
  ['a.css', '/* old:\n   #ff0000 and bg-blue-500\n*/'],
  ['a.html', '<!-- was\n fill="#ff0000" -->'],
  ['a.tsx', "const task = { id: '#3210', title: 'PR (#1234)' }"],
  ['a.tsx', "export const viewport = { themeColor: '#080808' }"],
  ['a.html', '<meta name="theme-color" content="#080808">'],
  ['a.js', "tg.setHeaderColor('#080808')"],
  ['a.tsx', '<p style={{ borderRadius: 8, width: 200 }} />'],
  ['a.css', '.x { white-space: nowrap; color: currentColor; fill: none; }'],
  ['a.tsx', '<p className="os-card" data-status="anything">os-level hooks</p>'],
  ['a.tsx', '<p className="rounded-full shadow-none drop-shadow-none" />'],
  ['a.css', '.x { box-shadow: none; text-shadow: var(--elevation); }'],
  ['a.css', '.x { box-shadow: 0 0 0 1px var(--os-border), inset 0 -1px 0 var(--os-border); }'],
  ['a.css', '.x { box-shadow: 0 0 0 2px color-mix(in srgb, var(--os-text) 20%, transparent); }'],
  ['a.tsx', '<p style={{ boxShadow: 0, width: 200 }} />'],
  ['a.tsx', '<p className="shadow-[inset_0_-1px_0_var(--os-border)]" />'],
  ['a.css', '.x { font-family: var(--os-font-mono); } .y { font-family: inherit; }'],
  ['a.css', '.x { font-family: "Plus Jakarta Sans", sans-serif; } .y { font: inherit; }'],
  ['a.css', '.x { font: 600 var(--os-size-ui)/1.5 var(--os-font-sans); }'],
  ['a.css', '.x { font: 14px var(--os-font-sans); font-weight: 600; font-size: 14px; }'],
  ['a.tsx', '<p style={{ fontFamily: inter.style.fontFamily }} />'],
  ['a.tsx', "const s = { fontFamily: type['--os-font-sans'] }"],
  ['a.tsx', "const s = { fontFamily: 'Inter' }"],
  ['a.css', '.x { border: 1px solid var(--red); outline: none; }'],
  ['a.tsx', 'const s = { border: theme.red }'],
  ['a.css', '.x { margin: -1px; padding: 2px; gap: 12px 1.25rem; }'],
  ['a.css', '.x { padding: calc(var(--os-space-4) * 2) max(13px, 2vw); margin: 0 auto; }'],
  ['a.css', '.x { width: 13px; top: 13px; scroll-margin: 13px; --card-gap: 13px; }'],
  ['a.tsx', '<p style={{ margin: 0, width: "13px", gap: 13 }} />'],
  ['a.tsx', '<a href="#section-13" className="p-4 gap-[var(--os-space-2)] w-[13px]" />'],
  // 32px and 24px are the headings on a narrow screen.
  ['a.css', '.x { font-size: 32px; } .y { font-size: 1.5rem; } .z { font-size: 1.1em; }'],
  ['a.tsx', '<p className="text-[14px]" />'],
]
for (const [path, text] of good) {
  test(`accepts ${text}`, () => assert.deepEqual(found(path, text), []))
}

test('os-allow with a reason, in any language, suppresses the line and is reported', () => {
  assert.deepEqual(found('a.css', '.x { color: #0af; } /* os-allow: đúng màu logo đối tác */'), ['allowed:raw-color'])
})

test('unknown-name says which name is wrong and on which line', () => {
  const [finding] = checkSource('a.css', 'a {\n  color: var(--os-accent);\n}')
  assert.equal(finding.line, 2)
  assert.match(finding.message, /^--os-accent /)
})
