import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkSource } from '../kit/check-brand.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const found = (path, text) => checkSource(path, text).map((f) => `${f.level}:${f.rule}`)

const bad = [
  ['a.css', '.x { color: #fff; }', 'error:raw-color'],
  ['a.css', '.x { border: 1px solid #303030; }', 'error:raw-color'],
  ['a.css', '.x { color: oklch(0.7 0.1 200); }', 'error:raw-color'],
  ['a.css', ':root { --brand: #00f; }', 'error:raw-color'],
  ['a.tsx', '<p className="text-[#D7FF6B]" />', 'error:raw-color'],
  ['a.tsx', "const c = 'rgba(0, 0, 0, 0.5)'", 'error:raw-color'],
  ['a.html', '<svg fill="#a3a3a3"></svg>', 'error:raw-color'],
  ['a.tsx', '<p className="hover:bg-blue-500/20" />', 'error:tailwind-palette'],
  ['a.tsx', '<p className="text-zinc-400" />', 'error:tailwind-palette'],
  ['a.js', "gsap.to('.x', { y: 0 })", 'error:reduced-motion'],
  ['a.js', 'requestAnimationFrame(tick)', 'error:reduced-motion'],
  ['a.css', '.x { color: #fff; } /* os-allow */', 'error:os-allow-reason'],
  ['a.tsx', '<p className="shadow-[0_0_20px_rgba(255,255,255,0.1)]" />', 'error:raw-color'],
  ['a.tsx', '<p className="shadow-[0_0_20px_#ff0000]" />', 'error:raw-color'],
  ['a.tsx', '<p className="drop-shadow-[0_0_8px_rgb(255_0_0/0.5)]" />', 'error:raw-color'],
  ['a.css', 'background: linear-gradient(\n  #667eea 0%,\n  #764ba2 100%\n);', 'error:raw-color'],
  ['a.css', 'background:\n    #ff0000;', 'error:raw-color'],
  ['a.css', '* { color: #ff0000; }', 'error:raw-color'],
  ['a.css', '.x { color: red; }', 'error:raw-color'],
  ['a.html', '<path fill="white" />', 'error:raw-color'],
  ['a.tsx', "const c = '#333'", 'error:raw-color'],
  ['a.tsx', '<p className="text-[#123]" />', 'error:raw-color'],
  ['a.tsx', "export const viewport = { themeColor: '#ffaa00' }", 'error:raw-color'],
  ['a.tsx', '<input accept="image/*" /><p color="#ff0000" /> {/* note */}', 'error:raw-color'],
  ['a.tsx', '<p className="bg-white text-black" />', 'error:tailwind-palette'],
  ['a.tsx', '<p className="shadow-2xl" />', 'warn:effect'],
  ['a.tsx', '<p className="flex os-button-primary" />', 'error:unknown-name'],
  ['a.html', '<p class="os-btn os-btn-large">', 'error:unknown-name'],
  ['a.css', '.x { color: var(--os-accent); }', 'error:unknown-name'],
  ['a.tsx', '<p className="bg-os-card" />', 'error:unknown-name'],
  ['a.tsx', '<p className="bg-(--os-accent)" />', 'error:unknown-name'],
  ['a.tsx', '<p className={cn("os-card", on && "os-card-active")} />', 'error:unknown-name'],
  ['a.tsx', '<p\n  className={cn(\n    "os-btn os-btn-large",\n  )}\n/>', 'error:unknown-name'],
  ['a.js', "node.classList.add('os-toast-visible')", 'error:unknown-name'],
  ['a.html', '<span class="os-badge" data-status="completed">Completed</span>', 'error:unknown-value'],
  ['a.html', '<span data-priority="P0" class="os-priority">P0 Critical</span>', 'error:unknown-value'],
  ['a.html', '<div class="os-node" data-state="executing">', 'error:unknown-value'],
  ['a.html', '<span class="os-agent-state" data-state="executing">Executing</span>', 'error:unknown-value'],
  ['a.html', '<tr data-state="selected"><td><span class="os-agent-state" data-state="executing">Executing</span></td></tr>', 'error:unknown-value'],
  ['a.tsx', '<article className="os-card os-agent" data-role="manager">', 'error:unknown-value'],
  ['a.html', '<canvas data-particle="spiral" aria-hidden="true"></canvas>', 'error:unknown-value'],
  ['a.html', '<div class="os-pattern" data-pattern="spiral" aria-hidden="true"></div>', 'error:unknown-value'],
  ['a.css', '.x { color: var(--os-accent, var(--os-text)); }', 'error:unknown-name'],
  ['a.css', '.x { backdrop-filter: blur(12px); }', 'warn:effect'],
  ['a.css', '.x { border-top-left-radius: 24px; }', 'warn:radius'],
  ['a.tsx', '<p style={{ borderTopLeftRadius: 24 }} />', 'warn:radius'],
  ['a.tsx', "<p style={{ transition: 'all 0.2s' }} />", 'warn:transition-all'],
  ['a.css', '.x { background: linear-gradient(red, blue); }', 'warn:gradient'],
  ['a.tsx', '<p className="bg-gradient-to-r" />', 'warn:gradient'],
  ['a.css', '.x { border-radius: 12px; }', 'warn:radius'],
  ['a.css', '.x { border-radius: 1rem 0 0 0; }', 'warn:radius'],
  ['a.tsx', '<p style={{ borderRadius: 16 }} />', 'warn:radius'],
  ['a.tsx', '<p className="rounded-[20px]" />', 'warn:radius'],
  ['a.css', '.x { transition: all 200ms; }', 'warn:transition-all'],
  ['a.tsx', '<p className="transition-all" />', 'warn:transition-all'],
]
for (const [path, text, expected] of bad) {
  test(`flags ${expected} in ${text}`, () => assert.ok(found(path, text).includes(expected)))
}

const good = [
  ['a.css', '.x { color: var(--os-text); }'],
  ['a.css', '.x { background: color-mix(in srgb, var(--os-black) 60%, transparent); }'],
  ['a.css', '  --background: oklch(1 0 0);'],
  ['a.css', '  --sidebar-primary-foreground: oklch(0.985 0 0);'],
  ['a.css', 'a:hover #add { color: var(--os-text); }'],
  ['a.html', '<a href="#add">Issue #123</a>'],
  ['a.html', '<use href="icons.svg#fade" /><rect fill="url(#abc)" />'],
  ['a.html', '&#8203;'],
  ['a.js', 'class A { #add() { return this.#add } }'],
  ['a.js', "document.querySelector('#fade')"],
  ['a.js', "heroEntrance(gsap, root)"],
  ['a.js', "// prefers-reduced-motion is handled here\nrequestAnimationFrame(tick)"],
  ['a.tsx', '<p className="bg-os-surface text-os-muted rounded-[8px] transition-colors" />'],
  ['a.css', '.x { border-radius: 50%; } .y { border-radius: 9999px; } .z { border-radius: 0.5rem; }'],
  ['a.css', '.x { mask-image: linear-gradient(black, transparent); }'],
  ['a.css', '/* #303030 is below 3:1 */'],
  ['a.tsx', '<p className="os-btn os-btn-primary">Runs on os-level hooks</p>'],
  ['a.tsx', '<p className={`os-btn os-btn-${kind}`} />'],
  ['a.js', "import locale from 'os-locale'"],
  ['a.js', "import grid from 'os-grid-utils'"],
  ['a.tsx', '<b className={"os-btn os-btn-" + kind} />'],
  ['a.tsx', '<p className="bg-os-surface-raised/50 border-t-os-border hover:text-os-muted" />'],
  ['a.tsx', '<p className={`bg-os-status-${status}`} />'],
  ['a.tsx', '<span className="os-badge" data-status={task.status}>{label}</span>'],
  ['a.html', '<span class="os-badge" data-status="done">Completed</span>'],
  ['a.html', '<div class="os-node" data-state="offline">'],
  ['a.html', '<span class="os-agent-state" data-state="approval">Approval required</span>'],
  ['a.html', '<tr data-state="selected"><td><span class="os-agent-state" data-state="running">Running</span></td></tr>'],
  ['a.html', '<article class="os-card os-agent" data-role="specialist">'],
  ['a.html', '<span class="os-agent-state" data-role="page" data-state="done">'],
  ['a.html', '<div class="tabs" data-state="active" data-status="loading">'],
  ['a.html', '<div class="os-pattern" data-pattern="orbital" aria-hidden="true"></div><svg data-pattern="dots">'],
  ['a.js', 'node.style.color = `var(--os-status-${status})`'],
  ['a.css', '/* old:\n   #ff0000 and bg-blue-500\n*/'],
  ['a.html', '<!-- was\n fill="#ff0000" -->'],
  ['a.css', '#fade,\n#added {'],
  ['a.tsx', "const task = { id: '#3210', title: 'PR (#1234)' }"],
  ['a.tsx', "export const viewport = { themeColor: '#080808' }"],
  ['a.html', '<meta name="theme-color" content="#080808">'],
  ['a.js', "tg.setHeaderColor('#080808')"],
  ['a.js', 'requestAnimationFrame(() => ref.current?.focus())'],
  ['a.tsx', '<p style={{ borderRadius: 8, width: 200 }} />'],
  ['a.tsx', '<p className="shadow-[0_0_0_1px_hsl(var(--border))]" />'],
  ['a.css', '.x { white-space: nowrap; color: currentColor; fill: none; }'],
]
for (const [path, text] of good) {
  test(`accepts ${text}`, () => assert.deepEqual(found(path, text), []))
}

test('os-allow with a reason suppresses the line and is reported', () => {
  const [finding, ...rest] = checkSource('a.css', '.x { color: #0af; } /* os-allow: partner logo colour */')
  assert.equal(finding.level, 'allowed')
  assert.deepEqual(rest, [])
})

test('unknown-name says which name is wrong', () => {
  assert.match(checkSource('a.tsx', '<p className="os-card os-panel" />')[0].message, /^os-panel /)
})

test('os-allow accepts a Vietnamese reason', () => {
  assert.deepEqual(found('a.css', '.x { color: #0af; } /* os-allow: đúng màu logo đối tác */'), ['allowed:raw-color'])
})

test('components/ui only downgrades errors and hides shadcn defaults', () => {
  assert.deepEqual(found('src/components/ui/button.tsx', '<p className="bg-blue-500 transition-all" />'), ['warn:tailwind-palette'])
})

test('the stock shadcn globals.css is clean', () => {
  const css = readFileSync(join(root, 'tests/fixtures/shadcn-globals.css'), 'utf8')
  assert.deepEqual(found('app/globals.css', css), [])
})

function run(files, args = []) {
  const dir = mkdtempSync(join(tmpdir(), 'check-brand-'))
  try {
    cpSync(join(root, 'kit'), join(dir, '88os'), { recursive: true })
    for (const [path, text] of Object.entries(files)) {
      mkdirSync(dirname(join(dir, path)), { recursive: true })
      writeFileSync(join(dir, path), text)
    }
    return spawnSync(process.execPath, ['88os/check-brand.mjs', ...args.map((arg) => arg.replace('<dir>', dir).replace('<DIR-LOWER>', dir.replace(/^[A-Z]:/, (drive) => drive.toLowerCase())))], { cwd: dir, encoding: 'utf8' })
  } finally {
    rmSync(dir, { recursive: true })
  }
}

test('CLI: scans the current folder by default, prints the version, exits 0 when clean', () => {
  const { status, stdout } = run({ 'app/globals.css': '@import "../88os/88os.css";', 'app/page.tsx': '<p className="os-card" />' })
  assert.equal(status, 0, stdout)
  assert.match(stdout, /88OS check \d+\.\d+\.\d+/)
})

test('CLI: exits 1 on an error and skips node_modules', () => {
  const { status, stdout } = run({ 'app/a.css': '.x { color: #fff; }', 'node_modules/b.css': '.x { color: #fff; }' })
  assert.equal(status, 1)
  assert.match(stdout, /app[\\/]a\.css:1 +error +raw-color/)
  assert.doesNotMatch(stdout, /node_modules/)
})

const needs = [
  ['88os.css', '<p className="flex os-card" />'],
  ['88os.css', '<p\n  className={cn(xs.map((x) => x), "os-card")}\n/>'],
  ['88os.css', 'const card = cva("os-card")'],
  ['88os.css', "import { TaskCard } from '@/components/88os/task-card'"],
  ['shadcn.css', '<p className="bg-os-surface" />'],
  ['tokens.css', "<p style={{ color: 'var(--os-text)' }} />"],
  ['particle-field.js', '<canvas data-particle="sphere" />'],
]
for (const [file, source] of needs) {
  test(`CLI: ${JSON.stringify(source)} needs ${file}`, () => {
    const missing = run({ 'app/page.tsx': source })
    assert.equal(missing.status, 1)
    assert.match(missing.stdout, new RegExp(`kit-not-loaded +load 88os/${file}`))
    const loaded = run({ 'app/page.tsx': source, 'app/globals.css': `@import "../88os/${file}";` })
    assert.equal(loaded.status, 0, loaded.stdout)
  })
}

test('CLI: shadcn colour variables are only exempt while shadcn.css overrides them', () => {
  const css = ':root {\n  --background: #ffffff;\n}'
  assert.match(run({ 'app/globals.css': css }).stdout, /kit-not-loaded +load 88os\/shadcn\.css/)
  assert.equal(run({ 'app/globals.css': `@import "../88os/shadcn.css";\n${css}` }).status, 0)
})

test('CLI: a partial scan does not ask for stylesheets it cannot see', () => {
  const { status, stdout } = run({ 'app/page.tsx': '<p className="os-card" />' }, ['app/page.tsx'])
  assert.equal(status, 0, stdout)
})

test('CLI: image paths and colour utilities are not kit classes', () => {
  const { stdout } = run({ 'app/page.tsx': 'import locale from "os-locale"\n<img className="w-4" src="/os-logo.svg" />' })
  assert.doesNotMatch(stdout, /kit-not-loaded/)
})

test('CLI: skips its own tokens with an absolute path in any drive-letter case', () => {
  for (const arg of ['<dir>', '<DIR-LOWER>']) {
    const { status, stdout } = run({ 'a.css': '.x { color: inherit; }' }, [arg])
    assert.equal(status, 0, stdout)
  }
})

test('CLI: fails instead of passing when there is nothing to scan', () => {
  const { status, stdout } = run({}, ['missing'])
  assert.equal(status, 1)
  assert.match(stdout, /not found: missing/)
})

test('CLI: lists os-allow lines', () => {
  const { status, stdout } = run({ 'a.css': '.x { color: #0af; } /* os-allow: partner logo */' })
  assert.equal(status, 0, stdout)
  assert.match(stdout, /1 os-allow/)
})
