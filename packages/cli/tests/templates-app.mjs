// The app and the browser side of templates.check.mjs: it installs the packed core and CLI and adds every template.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { after, before } from 'node:test'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { startConsumerApp } from '../../core/scripts/consumer-app.mjs'
import { TEMPLATES } from '../src/add.mjs'

const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js')
export const names = Object.keys(TEMPLATES)
// Their server call always refuses. A copy where it succeeds stands for a connected project.
const CONNECTED = ['login', 'settings-form', 'ai-chat', 'agent-approval']

/** A page of the app with a server of its own: each answer waits for the test, the first one refuses, then there are no runs. */
const RUNS_STATES_PAGE = `'use client'
import RunHistory from '../../components/run-history'
let asked = 0
const load = () => new Promise<never[]>((resolve, reject) => {
  const first = ++asked === 1
  Object.assign(window, { asked, answer: () => (first ? reject(new Error('refused')) : resolve([])) })
})
export default function Page() { return <RunHistory load={load} /> }
`

const route = (name) => `import Screen from '../../components/${name}'\nexport default function Page() { return <Screen /> }\n`
const files = {
  'next.config.mjs': 'export default { turbopack: { root: import.meta.dirname } }\n',
  'tsconfig.json': '{ "compilerOptions": { "strict": true } }\n',
  'app/layout.tsx': `import type { ReactNode } from 'react'
import '@88os/core/base.css'
import '@88os/core/styles.css'
export const metadata = { title: '88OS templates', icons: 'data:,' }
export default function Layout({ children }: { children: ReactNode }) { return <html lang="en"><body>{children}</body></html> }\n`,
  'app/run-history-states/page.tsx': RUNS_STATES_PAGE,
  'app/page.tsx': 'export default function Page() { return <main><h1>Home</h1></main> }\n',
  ...Object.fromEntries([...names, ...CONNECTED.map((name) => `${name}-connected`)].map((name) => [`app/${name}/page.tsx`, route(name)])),
}

export let app
/** What "88os check" said about the project with the added templates. */
export let checked
let browser

function prepare(run, dir) {
  run('npx 88os init')
  for (const name of names) run(`npx 88os add ${name}`)
  checked = run('npx 88os check')
  for (const name of CONNECTED) {
    const source = readFileSync(join(dir, 'components', `${name}.tsx`), 'utf8')
    const connected = source.replace(/return text\.refused\r?\n/, 'return\n')
    assert.notEqual(connected, source, name)
    writeFileSync(join(dir, 'components', `${name}-connected.tsx`), connected)
  }
}

before(async () => {
  browser = await chromium.launch({ channel: 'chrome' })
  const packages = ['..', '../../core'].map((path) => fileURLToPath(new URL(path, import.meta.url)))
  app = await startConsumerApp({ files, packages, prepare })
})
after(() => Promise.all([app?.stop(), browser?.close()]))

/** Every message in the console and every script error fails the test. "telegram" is what Telegram's script holds. */
export async function openPage(t, path, width = 1280, { height = 800, telegram = '', ...options } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', ...options })
  await context.route('https://telegram.org/**', (route) => route.fulfill({ contentType: 'text/javascript', body: telegram }))
  const problems = []
  const page = await context.newPage()
  page.on('pageerror', (error) => problems.push(error.message))
  page.on('console', (message) => { if (['error', 'warning'].includes(message.type())) problems.push(message.text()) })
  t.after(async () => { await context.close(); assert.deepEqual(problems, []) })
  await page.goto(`${app.url}${path}`, { waitUntil: 'networkidle' })
  return page
}

export async function assertAccessible(page, label) {
  await page.addScriptTag({ path: axe })
  const violations = await page.evaluate(async () => (await window.axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations
    .map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target.join(' ')).join(', ')}`))
  assert.deepEqual(violations, [], label)
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0, `${label}: sideways scroll`)
}

export const focused = (locator) => locator.evaluate((element) => element === document.activeElement)
export const press = async (locator, key = 'Enter') => { await locator.focus(); await locator.press(key) }
export const warnsBeforeLeaving = (page) => page.evaluate(() => !window.dispatchEvent(new Event('beforeunload', { cancelable: true })))
