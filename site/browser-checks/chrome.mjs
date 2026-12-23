import { readFile } from 'node:fs/promises'
import { after, before } from 'node:test'
import { chromium } from 'playwright-core'

const kit = new URL('../../kit/', import.meta.url)
const types = { css: 'text/css', html: 'text/html; charset=utf-8', js: 'text/javascript', svg: 'image/svg+xml' }

/** Uses the Chrome of this computer. Pages get the files of ../kit under https://kit.test/, and nothing from the network. */
export function useChrome() {
  let browser
  before(async () => { browser = await chromium.launch({ channel: 'chrome' }) })
  after(() => browser.close())
  return async (options) => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options })
    await context.route('**', (route) => route.abort())
    await context.route('https://kit.test/**', async (route) => {
      const path = new URL(route.request().url()).pathname.slice(1)
      await route.fulfill({ body: await readFile(new URL(path, kit)), contentType: types[path.split('.').at(-1)] })
    })
    const page = await context.newPage()
    page.setDefaultTimeout(5000)
    page.on('pageerror', (error) => { throw error }) // an empty page also has no buttons
    return page
  }
}
