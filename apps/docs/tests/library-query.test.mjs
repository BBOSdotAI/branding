import assert from 'node:assert/strict'
import { test } from 'node:test'
import { findItems, NO_QUERY, readQuery, writeQuery } from '../lib/library-query.ts'

const GROUPS = ['actions', 'forms', 'data']
const read = (address) => readQuery(new URLSearchParams(address), GROUPS)
const item = (name, more = {}) => ({ name, keywords: '', description: '', group: 'forms', status: 'stable', fresh: false, ...more })
const names = (items, query) => findItems(items, { ...NO_QUERY, ...query }).map(({ name }) => name)

test('an address gives the same query again, and keeps what is not about the library', () => {
  const query = { q: 'đăng nhập', groups: ['forms', 'data'], status: 'new', sort: 'name', list: true }
  const address = writeQuery(query, '?utm=x&group=actions')
  assert.match(address, /group=forms,data/)
  assert.match(address, /utm=x/)
  assert.deepEqual(read(address), query)
  assert.equal(writeQuery(NO_QUERY, address), '?utm=x')
  assert.equal(writeQuery(NO_QUERY), '')
})

test('an address with one topic is from before, and unknown values are left out', () => {
  assert.deepEqual(read('group=data').groups, ['data'])
  assert.deepEqual(read('group=agents&status=old&sort=size&view=table&kind=screen'), { ...NO_QUERY, status: undefined, sort: undefined })
})

test('the name comes before the other names, and those before the description', () => {
  const items = [
    item('Checkbox', { description: 'An input that is on or off.' }),
    item('Field', { keywords: 'field, input label' }),
    item('InputGroup'),
    item('Input'),
    item('Card'),
  ]
  assert.deepEqual(names(items, { q: 'input' }), ['Input', 'InputGroup', 'Field', 'Checkbox'])
  // A whole other name before a part of one.
  assert.deepEqual(names([item('SegmentedControl', { keywords: 'toggle group' }), item('Switch', { keywords: 'switch, toggle' })], { q: 'toggle' }), ['Switch', 'SegmentedControl'])
})

test('case, accents and the order of the words do not matter, but every word has to be there', () => {
  const items = [item('Đăng nhập', { keywords: 'login, sign in' }), item('Nhập liệu'), item('登录')]
  assert.deepEqual(names(items, { q: 'dang nhap' }), ['Đăng nhập'])
  assert.deepEqual(names(items, { q: ' NHẬP  dang' }), ['Đăng nhập'])
  assert.deepEqual(names(items, { q: 'sign in' }), ['Đăng nhập'])
  assert.deepEqual(names(items, { q: '登' }), ['登录'])
  assert.deepEqual(names(items, { q: 'dang xuat' }), [])
  assert.deepEqual(names(items, { q: '   ' }), ['Đăng nhập', 'Nhập liệu', '登录'])
})

test('filters go together, and the order is the one that is asked for', () => {
  const items = [
    item('Switch', { status: 'experimental' }),
    item('Slider', { status: 'experimental', fresh: true }),
    item('Table', { group: 'data' }),
    item('Button', { group: 'actions' }),
  ]
  assert.deepEqual(names(items, {}), ['Switch', 'Slider', 'Table', 'Button'])
  assert.deepEqual(names(items, { groups: ['data', 'actions'] }), ['Table', 'Button'])
  assert.deepEqual(names(items, { groups: ['forms'], status: 'new' }), ['Slider'])
  assert.deepEqual(names(items, { status: 'experimental' }), ['Switch', 'Slider'])
  assert.deepEqual(names(items, { sort: 'name' }), ['Button', 'Slider', 'Switch', 'Table'])
  assert.deepEqual(names(items, { sort: 'new' }), ['Slider', 'Switch', 'Button', 'Table'])
  assert.deepEqual(names(items, { sort: 'name', q: 's' }), ['Slider', 'Switch'])
})
