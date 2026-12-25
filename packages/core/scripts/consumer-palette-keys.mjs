// The command palette with a real keyboard and a real focus. consumer.check.mjs imports it.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { openPage } from './consumer-browser.mjs'

const palette = (page) => page.getByRole('dialog', { name: 'Commands' })
const search = (page) => page.getByRole('combobox', { name: 'Commands' })
const runs = (page) => page.locator('output').textContent()
const focused = (page) => page.locator(':focus').evaluate((element) => element.getAttribute('aria-label') ?? element.textContent)
const closed = async (page) => {
  await palette(page).waitFor({ state: 'detached' })
  await page.waitForTimeout(100) // a focus that comes back late would show
}
const open = async (page) => {
  await page.keyboard.press('Control+k')
  await page.locator('[role="option"][data-highlighted]').waitFor()
  // The dialog moves the focus a frame later: keys typed before that go to the field behind it.
  await page.locator('[role="combobox"]:focus').waitFor()
}
const start = async (t, options) => {
  const page = await openPage(t, '/palette', options)
  await page.getByRole('textbox', { name: 'Title' }).focus()
  return page
}

for (const [name, close] of [['Escape', (page) => page.keyboard.press('Escape')], ['Ctrl K', (page) => page.keyboard.press('Control+k')], ['a press outside', (page) => page.mouse.click(5, 600)]]) {
  test(`palette: opened from a field, ${name} closes it and the focus goes back into the field`, async (t) => {
    const page = await start(t)
    await open(page)
    assert.equal(await focused(page), 'Commands')
    await close(page)
    await closed(page)
    assert.deepEqual([await focused(page), await runs(page)], ['Title', ''])
  })
}

test('palette: the keyboard finds without accents, runs once, and a new opening is empty', async (t) => {
  const page = await start(t)
  await open(page)
  await page.keyboard.type('doi nguoi')
  assert.deepEqual(await page.getByRole('option').allTextContents(), ['Đổi người làm'])
  await page.keyboard.press('Enter')
  await palette(page).waitFor({ state: 'detached' })
  await open(page)
  assert.deepEqual([await search(page).inputValue(), await page.getByRole('option').count()], ['', 5])
  await page.keyboard.press('Space')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await palette(page).waitFor({ state: 'detached' })
  assert.equal(await runs(page), 'doi assign')
})

test('palette: a press on a command runs it once, also after the button that opens it', async (t) => {
  const page = await start(t)
  const trigger = page.getByRole('button', { name: 'Search' })
  await trigger.click()
  await page.getByRole('option', { name: /Database ERD/ }).click()
  await closed(page)
  assert.deepEqual([await runs(page), await focused(page)], ['erd', 'Search'])
})

test('palette: a command finds the palette gone and the focus back, and two presses at once run it once', async (t) => {
  const page = await start(t)
  await open(page)
  await page.keyboard.press('Enter')
  await closed(page)
  assert.equal(await page.locator('body').getAttribute('data-at-run'), 'false Title')
  await open(page)
  await page.getByRole('option').first().evaluate((row) => { row.click(); row.click() })
  await closed(page)
  assert.equal(await runs(page), 'create create')
})

test('palette: a press beside the rows, or one that ends over the palette, leaves the keyboard working', async (t) => {
  const page = await start(t)
  await open(page)
  for (const part of [page.getByText('Tasks', { exact: true }), page.locator('[role="dialog"] svg'), page.getByRole('listbox')]) {
    await part.click({ position: { x: 3, y: 3 } })
    assert.equal(await focused(page), 'Commands')
  }
  await page.mouse.move(5, 600)
  await page.mouse.down()
  await page.mouse.move(500, 150)
  await page.mouse.up()
  assert.equal(await focused(page), 'Commands')
  await page.keyboard.type('erd')
  assert.equal(await page.getByRole('option').count(), 1)
  await page.getByRole('option').click({ trial: true })
  const row = await page.getByRole('option').boundingBox()
  await page.mouse.move(row.x + 20, row.y + 20)
  for (const step of ['down', 'up']) await page.mouse[step]({ clickCount: 2 }) // the second click of a double click
  await page.waitForTimeout(100)
  assert.deepEqual([await runs(page), await palette(page).count()], ['', 1])
})

test('palette: what a command opens keeps the focus', async (t) => {
  const page = await start(t)
  await page.getByRole('button', { name: 'Search' }).focus()
  await open(page)
  await page.keyboard.type('sync') // its command puts the focus in the field
  await page.keyboard.press('Enter')
  await closed(page)
  assert.equal(await focused(page), 'Title')
})

test('palette: a held Enter runs one command and does not press the dialog it opens', async (t) => {
  const page = await start(t)
  await open(page)
  await page.keyboard.type('assign')
  await page.keyboard.down('Enter')
  const dialog = page.getByRole('dialog', { name: 'Assign' })
  await dialog.waitFor()
  await page.waitForFunction(() => document.querySelector('[role="dialog"]').contains(document.activeElement))
  assert.equal(await focused(page), 'Confirm')
  for (let repeat = 0; repeat < 5; repeat++) await page.keyboard.down('Enter')
  await page.keyboard.up('Enter')
  assert.equal(await runs(page), 'assign')
  await page.keyboard.press('Enter') // a new press works
  assert.equal(await runs(page), 'assign confirmed')
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'detached' })
  await page.waitForTimeout(100)
  assert.equal(await focused(page), 'Title')
})

test('palette: over an open dialog it works, and leaves the dialog open', async (t) => {
  const page = await start(t, { reducedMotion: 'reduce' })
  await open(page)
  await page.keyboard.type('assign')
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Assign' })
  await dialog.waitFor()
  await open(page)
  await page.keyboard.type('erd')
  assert.equal(await focused(page), 'Commands')
  await page.keyboard.press('Enter')
  await closed(page)
  assert.deepEqual([await runs(page), await dialog.isVisible(), await dialog.evaluate((element) => element.contains(document.activeElement))], ['assign erd', true, true])
})
