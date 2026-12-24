import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { TaskProgress } from './task-progress.tsx'

test('says the finished steps in words and in a bar named by the title', () => {
  render(<TaskProgress title="Competitor report" done={3} total={5} />)
  screen.getByRole('heading', { level: 3, name: 'Competitor report' })
  screen.getByText('3/5 steps')
  const bar = screen.getByRole<HTMLProgressElement>('progressbar', { name: 'Competitor report' })
  expect([bar.value, bar.max]).toEqual([3, 5])
})

test('without a known total there is no bar, and the unit is the word of the project', () => {
  render(<TaskProgress title="Scan" done={0} total={0} unit="tệp" titleAs="h2" id="p" />)
  expect(screen.queryByRole('progressbar')).toBeNull()
  expect([screen.getByRole('article').id, screen.getByRole('article').textContent]).toEqual(['p', 'Scan0/0 tệp'])
})
