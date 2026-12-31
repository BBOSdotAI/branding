import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { LineChart, type LineChartProps } from './line-chart.tsx'

const week = [['Mon', 8], ['Tue', 11], ['Wed', 10], ['Thu', 14], ['Fri', 13], ['Sat', 6], ['Sun', 17]].map(([label, value]) => ({ label: label as string, value: value as number }))
const chart = (props: Partial<LineChartProps> = {}) => render(<LineChart title="Throughput" label="Completed tasks per day" points={week} {...props} />).container

const paths = (container: HTMLElement) => [...container.querySelectorAll('svg path')]
const marks = (container: HTMLElement) => paths(container).slice(1).map((path) => path.getAttribute('d'))
/** What shows with the pointer at these places of a drawing 600 wide: the number, its label, and where it stands. */
const under = (container: HTMLElement, ...places: number[]) => {
  const svg = container.querySelector('svg')!
  svg.getBoundingClientRect = () => ({ left: 100, width: 600 }) as DOMRect
  return places.map((x) => {
    fireEvent.pointerMove(svg, { clientX: 100 + x })
    const [, mark, value] = container.querySelector('svg ~ div:last-child')!.children as unknown as HTMLElement[]
    return [value.textContent, mark.getAttribute('style')!.match(/[\d.]+%/g)!.join(' ')]
  })
}
const axis = (container: HTMLElement, at: number) => [...container.querySelectorAll('[aria-hidden="true"]')[at].children].map((span) => span.textContent)
const cells = (container: HTMLElement) => [...container.querySelectorAll('tbody tr')].map((row) => [...row.children].map((cell) => cell.textContent))
const series = (...values: (number | null)[]) => values.map((value, index) => ({ label: `${index + 1}`, value }))

test('a drawing with a name, three y labels, the days and the numbers in a table', () => {
  const container = chart({ summary: '17 completed on Sunday', labelHeader: 'Day', valueHeader: 'Completed' })
  expect(screen.getByRole('figure').querySelector('figcaption')?.textContent).toBe('Throughput17 completed on Sunday')
  expect(screen.getByRole('img', { name: 'Completed tasks per day' }).tagName).toBe('svg')
  expect(axis(container, 0)).toEqual(['20', '10', '0'])
  expect(marks(container)).toEqual(['M0 120L100 90L200 100L300 60L400 70L500 140L600 30', 'M600 30h.01'])
  expect(under(container, 0, 149, 151, 700)).toEqual([['8 Mon', '0% 60%'], ['11 Tue', '16.666666666666664% 45%'], ['10 Wed', '33.33333333333333% 50%'], ['17 Sun', '100% 15%']])
  fireEvent.pointerLeave(container.querySelector('svg')!)
  expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(2)
  expect(axis(container, 1)).toEqual(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'])
  expect(container.querySelector('details > summary')?.textContent).toBe('View data')
  expect([...container.querySelectorAll('th')].map((head) => head.textContent)).toEqual(['Day', 'Completed'])
  expect(cells(container)[6]).toEqual(['Sun', '17'])
})

test.each([
  [[17], '20'], [[20], '20'], [[21], '50'], [[101], '200'], [[0.3], '0.5'], [[0, 0], '1'], [[null], '1'], [[], '1'],
])('the top of the y axis over %j is %s', (values, top) => {
  expect(axis(chart({ points: series(...values) }), 0)[0]).toBe(top)
})

test('max sets the top, and a value outside the plot is drawn on its edge', () => {
  const container = chart({ points: series(50, -5, 20), max: 40 })
  expect(axis(container, 0)).toEqual(['40', '20', '0'])
  expect(marks(container)[0]).toBe('M0 0L300 200L600 100')
  expect(cells(container).map(([, value]) => value)).toEqual(['50', '-5', '20'])
})

test('a missing value is a gap in the line and a dash in the table', () => {
  const container = chart({ points: series(4, null, 6, 8, NaN), max: 10 })
  expect(marks(container)).toEqual(['M0 120h.01M300 80L450 40', 'M450 40h.01'])
  expect(under(container, 100, 200, 400, 600).map(([text]) => text)).toEqual(['4 1', '6 3', '8 4', '8 4'])
  expect(cells(container).map(([, value]) => value)).toEqual(['4', '—', '6', '8', '—'])
})

test('one point stands in the middle', () => {
  const container = chart({ points: series(5) })
  expect(marks(container)).toEqual(['M300 0h.01', 'M300 0h.01'])
})

test.each([[series()], [series(null, null)]])('nothing to draw leaves the grid alone', (points) => {
  const container = chart({ points })
  expect(paths(container)).toHaveLength(1)
  fireEvent.pointerMove(container.querySelector('svg')!)
  expect(container.innerHTML).not.toContain('NaN')
})

test.each([
  [30, (index: number) => `${index + 1}`, ['1', '6', '11', '16', '21', '30']],
  [12, (index: number) => `T${index + 1}`, ['T1', 'T3', 'T5', 'T7', 'T9', 'T12']],
  [30, (index: number) => `2026-12-${index + 1}`, ['2026-12-1', '2026-12-30']],
])('%i points name no more days than fit, the first and the last among them', (length, name, shown) => {
  const container = chart({ points: Array.from({ length }, (_, index) => ({ label: name(index), value: index })) })
  expect(axis(container, 1)).toEqual(shown)
  expect(cells(container)).toHaveLength(length)
})

test('takes its own words and the props of its figure', () => {
  const container = chart({ dataLabel: 'Xem số liệu', className: 'mine', hidden: true })
  expect(container.querySelector('summary')?.textContent).toBe('Xem số liệu')
  expect([...container.querySelectorAll('th')].map((head) => head.textContent)).toEqual(['Label', 'Value'])
  const figure = screen.getByRole('figure', { hidden: true })
  expect([figure.hidden, figure.classList.contains('mine')]).toEqual([true, true])
})
