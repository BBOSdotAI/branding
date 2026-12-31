'use client'

import { LineChart } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'
import { ChoiceButtons } from '@/components/library/choice-buttons'

const RANGES = {
  '7 days': { total: '1,284', up: '+12%', max: 300, values: [132, 158, 149, 187, 176, 221, 261], label: (i: number) => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i] },
  '30 days': { total: '4,910', up: '+8%', max: 1200, values: [820, 870, 845, 905, 960, 930, 1010], label: (i: number) => `${1 + i * 5} Dec` },
  '90 days': { total: '13,467', up: '+21%', max: 5000, values: [3200, 3420, 3390, 3700, 3610, 4050, 4390], label: (i: number) => `Week ${40 + i * 2}` },
}
type Range = keyof typeof RANGES
const NAMES = Object.keys(RANGES) as Range[]

const styles = stylex.create({
  parts: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', justifyItems: 'end', gap: '12px', width: '100%', maxWidth: '640px' },
  chart: { width: '100%' },
})

export function ChartTile() {
  const [range, setRange] = useState<Range>('7 days')
  const { total, up, max, values, label } = RANGES[range]
  return (
    <div {...stylex.props(styles.parts)}>
      <ChoiceButtons label="Range" options={NAMES.map((value) => ({ value, label: value }))} value={range} onChange={setRange} />
      <LineChart title="Orders" summary={`${total} in ${range}, ${up}`} label={`Orders of the last ${range}: ${total}, ${up}`} max={max} points={values.map((value, i) => ({ label: label(i), value }))} {...stylex.props(styles.chart)} />
    </div>
  )
}
