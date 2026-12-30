import assert from 'node:assert/strict'
import { test } from 'node:test'
import { playgroundCode } from '../lib/playground-code.ts'
import { playgroundElement, readPlayground } from '../scripts/read-playground.ts'

const doc = (code, props = ['variant', 'loading', 'primary']) => ({
  name: 'Button',
  props: { variant: { type: "'primary' | 'ghost'", default: "'ghost'" }, loading: { type: 'boolean' }, primary: { type: 'boolean', default: 'true' }, label: { type: 'string' } },
  playground: { code, props },
})

test('the element is written again with the chosen props, and without those at their default', () => {
  const playground = readPlayground(doc('<Button variant="primary" data-x>Create task</Button>'))
  assert.equal(playgroundElement(playground), '<Button variant="primary" data-x {...props}>Create task</Button>')
  assert.deepEqual(playground.controls.map(({ name, initial }) => [name, initial]), [['variant', 'primary'], ['loading', false], ['primary', true]])
  const code = (values) => playgroundCode(playground, { variant: 'primary', loading: false, primary: true, ...values })
  assert.equal(code({}), '<Button variant="primary" data-x>Create task</Button>')
  assert.equal(code({ variant: 'ghost', loading: true, primary: false }), '<Button data-x loading primary={false}>Create task</Button>')
  assert.equal(playgroundCode(readPlayground(doc('<Button />', ['variant'])), { variant: 'primary' }), '<Button variant="primary" />')
})

test('a playground that the page could not change is refused', () => {
  assert.throws(() => readPlayground(doc('<><Button /></>')), /not one <Button>/)
  assert.throws(() => readPlayground(doc('<Button {...rest} />')), /spread/)
  assert.throws(() => readPlayground(doc('<Button />', ['size'])), /not a documented prop/)
  assert.throws(() => readPlayground(doc('<Button />', ['label'])), /cannot change "label"/)
})
