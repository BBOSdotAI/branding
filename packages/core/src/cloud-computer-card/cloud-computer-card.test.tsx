import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { CloudComputerCard } from './cloud-computer-card.tsx'

test('each known use is a bar with its name and value, written in percent too', () => {
  render(<CloudComputerCard name="Cloud Computer 01" cpu={32.4} memory={68} storage={0} />)
  screen.getByRole('heading', { level: 3, name: 'Cloud Computer 01' })
  const meters = screen.getAllByRole<HTMLMeterElement>('meter')
  expect(meters.map((meter) => [meter.getAttribute('aria-label'), meter.value, meter.max])).toEqual([['CPU', 32.4, 100], ['Memory', 68, 100], ['Storage', 0, 100]])
  expect([...screen.getByRole('article').querySelectorAll('dd')].map((value) => value.textContent)).toEqual(['32%', '68%', '0%'])
})

test('an unknown use says n/a and draws no bar, which would read as 0', () => {
  render(<CloudComputerCard name="B" cpu={null} memory={undefined} storage={NaN} labels={{ memory: 'Bộ nhớ', unknown: 'chưa rõ' }} />)
  expect(screen.queryByRole('meter')).toBeNull()
  expect(screen.getByRole('article').textContent).toBe('BCPUchưa rõBộ nhớchưa rõStoragechưa rõ')
})
