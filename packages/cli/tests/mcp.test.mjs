import assert from 'node:assert/strict'
import { Client } from '@modelcontextprotocol/client'
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { run } from './run-cli.mjs'

const bin = fileURLToPath(new URL('../bin/88os.mjs', import.meta.url))

/** A real client on a real "88os mcp" process. "legacy" opens with initialize, "auto" asks for the 2026 protocol. */
async function connect(t, mode = 'legacy') {
  const client = new Client({ name: 'test', version: '1.0.0' }, { versionNegotiation: { mode } })
  t.after(() => client.close())
  await client.connect(new StdioClientTransport({ command: process.execPath, args: [bin, 'mcp'] }))
  return async (name, input = {}) => {
    const { content, isError = false } = await client.callTool({ name, arguments: input })
    return { isError, texts: content.map(({ text }) => text), client }
  }
}

for (const mode of ['legacy', 'auto']) {
  test(`${mode}: the client sees four read-only tools and gets the text of the CLI`, async (t) => {
    const call = await connect(t, mode)
    const { client, texts } = await call('list')
    assert.equal(client.getProtocolEra(), mode === 'auto' ? 'modern' : 'legacy')
    const { tools } = await client.listTools()
    assert.deepEqual(tools.map(({ name }) => name).sort(), ['check_source', 'get_docs', 'get_template', 'list'])
    assert.ok(tools.every(({ annotations }) => annotations.readOnlyHint))
    assert.match(client.getInstructions(), /get_template/)
    assert.equal(`${texts[0]}\n`, run(['list']).stdout)
    for (const name of ['ApprovalCard', 'colors', 'kanban-board']) {
      assert.equal(`${(await call('get_docs', { name })).texts[0]}\n`, run(['docs', name]).stdout, name)
    }
  })
}

test('get_template gives the source of both files', async (t) => {
  const call = await connect(t)
  const { isError, texts } = await call('get_template', { name: 'Login' })
  assert.equal(isError, false)
  assert.match(texts[0], /^# login \(template\)/)
  for (const [index, file] of ['login.tsx', 'login.css'].entries()) {
    const source = readFileSync(new URL(`../resources/screens/login/${file}`, import.meta.url), 'utf8')
    assert.equal(texts[index + 1], `${file}\n\n\`\`\`${file.split('.')[1]}\n${source}\`\`\``)
  }
})

test('an unknown name is refused with the closest ones', async (t) => {
  const call = await connect(t)
  const docs = await call('get_docs', { name: 'ApprovalCards' })
  assert.equal(docs.isError, true)
  assert.match(docs.texts[0], /Did you mean ApprovalCard/)
  for (const name of ['logn', '../../package']) {
    const template = await call('get_template', { name })
    assert.equal(template.isError, true, name)
    assert.match(template.texts[0], /Did you mean /)
  }
  assert.match((await call('get_template', { name: 'logn' })).texts[0], /Did you mean login,/)
})

test('check_source reports what "88os check" reports, and refuses other files and bad input', async (t) => {
  const call = await connect(t)
  const content = '.a { color: #ff0000; }\n'
  const { texts, isError } = await call('check_source', { filename: 'src/a.css', content })
  assert.equal(isError, false)
  const cli = run(['check'], { 'src/a.css': content }).stdout.replaceAll('\\', '/')
  assert.equal(texts[0].split('\n')[0], cli.split('\n')[0])
  assert.match(texts[0], /\n1 errors, 0 warnings, 0 os-allow$/)
  assert.equal((await call('check_source', { filename: 'a.png', content })).isError, true)
  for (const [name, input] of [['check_source', { filename: 'a.css' }], ['get_docs', { name: 'x'.repeat(101) }], ['get_docs', {}]]) {
    const refused = await call(name, input).catch((error) => ({ isError: true, texts: [error.message] }))
    assert.equal(refused.isError, true, name)
  }
})
