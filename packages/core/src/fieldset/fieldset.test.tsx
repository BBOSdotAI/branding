import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { expect, test } from 'vitest'
import { Checkbox } from '../checkbox/checkbox.tsx'
import { Fieldset } from './fieldset.tsx'

test('is a group named by the legend, and disabled locks every control inside', () => {
  render(<Fieldset legend="Show tasks" disabled><Checkbox label="Done" /><Checkbox label="Blocked" /></Fieldset>)
  screen.getByRole('group', { name: 'Show tasks' })
  expect(screen.getAllByRole('checkbox').map((box) => box.matches(':disabled'))).toEqual([true, true])
})

test('native props, ref and class go to the fieldset, and hidden hides it', () => {
  const ref = createRef<HTMLFieldSetElement>()
  render(<Fieldset legend="Show tasks" ref={ref} name="scope" className="mine" hidden>x</Fieldset>)
  const group = screen.getByRole('group', { hidden: true })
  expect(ref.current).toBe(group)
  expect([group.getAttribute('name'), group.hidden]).toEqual(['scope', true])
  expect(group.className.split(' ').at(-1)).toBe('mine')
  // @ts-expect-error legend is missing
  void <Fieldset />
})
