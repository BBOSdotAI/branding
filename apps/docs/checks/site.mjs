// One "next start" of the built site and one Chrome for the checks. "pnpm check:browser" builds first.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createRequire } from 'node:module'
import { createServer } from 'node:net'
import { after, before } from 'node:test'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const app = fileURLToPath(new URL('..', import.meta.url))
const require = createRequire(import.meta.url)
const axe = require.resolve('axe-core/axe.min.js')
export let url
let browser
let server

const freePort = async () => {
  const probe = createServer().listen(0, '127.0.0.1')
  await once(probe, 'listening')
  const { port } = probe.address()
  probe.close()
  return port
}

before(async () => {
  browser = await chromium.launch({ channel: 'chrome' })
  const port = await freePort()
  server = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'start', '-H', '127.0.0.1', '-p', String(port)], { cwd: app, env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' }, stdio: 'ignore' })
  url = `http://127.0.0.1:${port}`
  for (let tries = 0; !(await fetch(`${url}/en`).catch(() => null))?.ok; tries++) {
    if (tries > 200 || server.exitCode !== null) throw new Error('next start does not answer')
    await new Promise((resolve) => setTimeout(resolve, 100))
  }
})
after(async () => {
  if (server && server.exitCode === null) { server.kill(); await once(server, 'exit') }
  await browser?.close()
})

/** Every message in the console and every script error fails the test, except those about an expected 404. */
export async function openPage(t, path, { status = 200, ...options } = {}) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'dark', ...options })
  const problems = []
  const page = await context.newPage()
  page.setDefaultTimeout(10000)
  page.on('pageerror', (error) => problems.push(error.message))
  page.on('console', (message) => {
    if (!['error', 'warning'].includes(message.type())) return
    if (status === 404 && message.text().includes('status of 404')) return
    problems.push(message.text())
  })
  t.after(async () => { await context.close(); assert.deepEqual(problems, []) })
  const response = await page.goto(`${url}${path}`, { waitUntil: 'networkidle' })
  assert.equal(response.status(), status, path)
  return page
}

export async function axeViolations(page, exclude = []) {
  await page.addScriptTag({ path: axe })
  const found = await page.evaluate(async (exclude) => (await window.axe.run({ exclude }, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations, exclude)
  return found.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target.join(' ')).join(', ')}`)
}

/** What moves has arrived. Particles are no animation of the browser, and what follows the scrolling never ends. */
export const settled = (page) => page.waitForFunction(() => document.getAnimations().every(({ playState, timeline }) => playState !== 'running' || timeline !== document.timeline))

/** Two frames after a resize: an open tooltip or menu is moved only in the first one. */
export const scrollsSideways = (page) => page.evaluate(async () => {
  for (let frame = 0; frame < 2; frame++) await new Promise((resolve) => requestAnimationFrame(resolve))
  return document.documentElement.scrollWidth > document.documentElement.clientWidth
})
