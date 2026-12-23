import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { translateMarkup } from '../site/lib/translate-markup.ts'

const root = new URL('../', import.meta.url)
const read = (path) => readFileSync(new URL(path, root), 'utf8')
const files = ['components', 'templates'].flatMap((folder) => readdirSync(new URL(`kit/${folder}/`, root)).map((name) => `kit/${folder}/${name}`))

/** Names only: the same in every language. */
const SAME_AS_ENGLISH = /^((\w+|Weekly Report) Agent|Cloud Computer \d+|@\w+|88os-core|AgentOS|Task OS|Gateway|Telegram|MCP Sync Server|Intelligence|in Motion|Intelligence in Motion|Asia\/\w+|Email|Esc|n\/a|v1\.0\.0)$/
/** Statuses, states, roles and the like: the rows with their code in the second cell. */
const namesInTables = (path) => read(path).match(/(?<=^\| )[^|`]+(?= \| `)/gm)

const texts = new Set()
for (const file of files) translateMarkup(read(file), (text) => texts.add(text) && text)

test('only the text that people read changes', () => {
  const html = `<html lang="en"><head><title>Tasks</title><style>a { content: "Open" }</style></head>
<!-- Open the <b>task</b> -->
<a class="open" href="#open" title="Open" aria-label="Open the
  task" data-use="Open">
  Open the
  task <b>TASK-031</b> <i>24</i>
</a><header>Open</header><input placeholder="Open" value="Open"><code>Open</code><pre>Open</pre><script>if (1 < 2) say('Open')</script>`
  const table = { Open: 'Mở', 'Open the task': 'Mở $& việc' }
  assert.equal(translateMarkup(html, (text) => table[text] ?? assert.fail(text)), `<html lang="en"><head><title>Tasks</title><style>a { content: "Open" }</style></head>
<!-- Open the <b>task</b> -->
<a class="open" href="#open" title="Mở" aria-label="Mở $& việc" data-use="Open">
  Mở $& việc <b>TASK-031</b> <i>24</i>
</a><header>Mở</header><input placeholder="Mở" value="Open"><code>Open</code><pre>Open</pre><script>if (1 < 2) say('Open')</script>`)
})

for (const locale of ['vi', 'zh']) {
  const table = JSON.parse(read(`site/messages/kit.${locale}.json`))

  test(`site/messages/kit.${locale}.json: each text in the examples and templates has a translation, and no translation is left over`, () => {
    assert.deepEqual(Object.keys(table).sort(), [...texts].sort())
  })

  test(`${locale}: a translation is not the English text, keeps the numbers and has no markup`, () => {
    for (const [text, translation] of Object.entries(table)) {
      if (!SAME_AS_ENGLISH.test(text)) assert.notEqual(translation, text)
      assert.ok(translation.trim() && !/[<>"&]/.test(translation), text)
      const numbers = translation.match(/\d+/g) ?? []
      for (const number of text.match(/\d+/g) ?? []) assert.ok(numbers.includes(number), `${text}: ${number}`)
    }
  })

  test(`${locale}: the previews use the words of the docs, and the descriptions quote words of the previews`, () => {
    const translated = namesInTables(`site/content/design.${locale}.md`)
    const inBoth = namesInTables('kit/DESIGN.md').map((name, index) => [name, translated[index]]).filter(([name]) => table[name])
    assert.ok(inBoth.length > 20)
    for (const [name, translation] of inBoth) assert.equal(table[name], translation, name)
    for (const [, label] of read(`site/messages/examples.${locale}.json`).matchAll(/“([^”]+)”/g)) assert.ok(Object.values(table).includes(label), label)
  })
}
