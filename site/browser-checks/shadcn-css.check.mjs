import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
import { compile } from 'tailwindcss'
import { useChrome } from './chrome.mjs'

const site = fileURLToPath(new URL('..', import.meta.url))
const { outputFiles: [bundle] } = await build({
  entryPoints: [resolve(site, 'browser-checks/shadcn-css-page.tsx')],
  tsconfig: resolve(site, 'tsconfig.json'),
  bundle: true,
  write: false,
  define: { 'process.env.NODE_ENV': '"production"' },
})
const openPage = useChrome()

async function loadStylesheet(id, base) {
  const path = id === 'tailwindcss' ? resolve(site, 'node_modules/tailwindcss/index.css') : resolve(base, id)
  return { path, base: dirname(path), content: await readFile(path, 'utf8') }
}

/** The page with the CSS that Tailwind makes of site/app/globals.css, which imports shadcn.css. */
async function openSamples() {
  const page = await openPage()
  await page.setContent('<html class="dark"><main></main></html>')
  await page.addScriptTag({ content: bundle.text })
  const classes = await page.evaluate(() => [...document.querySelectorAll('[class]')].flatMap((node) => [...node.classList]))
  const css = await compile(await readFile(resolve(site, 'app/globals.css'), 'utf8'), { base: resolve(site, 'app'), loadStylesheet })
  await page.addStyleTag({ content: `${css.build(classes)} * { transition: none !important }` })
  return page
}

const look = (page, id) => page.locator(`#${id}`).evaluate((node) => {
  const { height, paddingLeft, paddingRight, backgroundColor, borderTopColor, borderTopWidth } = getComputedStyle(node)
  return { height, paddingLeft, paddingRight, backgroundColor, borderTopColor, borderTopWidth }
})

test('stock outline buttons and inputs look like os-btn and os-input, also under the mouse', async () => {
  const page = await openSamples()
  const pairs = { 'kit-button': ['outline', 'in-dialog', 'link'], 'kit-input': ['input'], 'kit-invalid': ['invalid'] }
  for (const [kit, others] of Object.entries(pairs)) {
    const expected = await look(page, kit)
    await page.hover(`#${kit}`)
    const hovered = await look(page, kit)
    if (kit === 'kit-button') assert.deepEqual(await look(page, 'open-menu'), hovered, 'an open menu keeps the look of hover')
    for (const id of others) {
      assert.deepEqual(await look(page, id), expected, id)
      await page.hover(`#${id}`)
      assert.deepEqual(await look(page, id), hovered, `${id} under the mouse`)
    }
  }
})

test('a className of the project wins over shadcn.css', async () => {
  const page = await openSamples()
  const sides = async (id) => { const { paddingLeft, paddingRight } = await look(page, id); return [paddingLeft, paddingRight] }
  assert.deepEqual(await sides('icon-left'), ['36px', '16px'])
  assert.deepEqual(await sides('icon-right'), ['16px', '40px'])
  assert.deepEqual(await sides('own-button'), ['32px', '16px'])
  assert.deepEqual(await sides('own-input'), ['4px', '4px'])
  for (const id of ['own-button', 'own-input']) assert.equal((await look(page, id)).backgroundColor, 'rgba(0, 0, 0, 0)', id)
})
