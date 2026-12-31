import assert from 'node:assert/strict'
import { test } from 'node:test'
import { KIND_SHAPES } from '../components/home/kind-shapes.ts'
import { byKind } from '../lib/resources.ts'

const DOTS = 1700
const TIMES = [0, 0.4, 1.9, 2.6, 7, 123.4]
const drawn = Object.entries(KIND_SHAPES).filter(([, shape]) => typeof shape === 'function')

test('every kind of the library has a picture', () => {
  assert.deepEqual(byKind().map(({ kind }) => kind).filter((kind) => !KIND_SHAPES[kind]), [])
})

for (const [kind, shape] of drawn) {
  test(`${kind}: every dot is on the canvas at any time, also when there are few, and the same input gives the same place`, () => {
    for (const count of [1, 7, 60, 935, DOTS]) {
      for (const time of TIMES) {
        for (let i = 0; i < count; i++) {
          const at = shape(i, count, time)
          assert.ok([at.x, at.y, at.z].every((value) => Math.abs(value) <= 1.02), `${i} of ${count} at ${time}: ${JSON.stringify(at)}`)
          assert.deepEqual(shape(i, count, time), at)
        }
      }
    }
  })
}
