import type { ComponentDoc } from '../doc-types.ts'

export const doc = {
  name: 'LineChart',
  kind: 'component',
  group: 'data',
  status: 'stable',
  delivery: 'package',
  description: 'One number over time, as a line, with the numbers in a table below it.',
  keywords: 'graph, trend, analytics',
  related: ['component/kpi-tile', 'primitive/table', 'screen/task-dashboard'],
  props: {
    title: { type: 'ReactNode', description: 'What is counted.' },
    summary: { type: 'ReactNode', description: 'The number to read first.' },
    label: { type: 'string', description: 'What the drawing says to a screen reader, so it is required: name the number, the period and the trend.' },
    points: { type: '{ label, value }[]', description: 'In order of time. Values are 0 or more; null is a gap in the line. Long labels mean fewer of them under the plot.' },
    max: { type: 'number', description: 'The top of the y axis, such as 100 for a percentage. Without it, a round number above the largest value.' },
    dataLabel: { type: 'string', default: "'View data'", description: 'Your own words for the line that opens the table.' },
    labelHeader: { type: 'string', default: "'Label'", description: 'The header of the labels in the table, such as Day.' },
    valueHeader: { type: 'string', default: "'Value'", description: 'The header of the values in the table.' },
  },
  guidelines: {
    do: { summary: 'Say the latest or the total number in summary, so that nobody has to read it off the line.' },
    dont: { series: 'Do not use it to compare several series or unrelated amounts: it draws one line over time.' },
  },
  a11y: {
    table: 'The same numbers are in a table, which a keyboard, a touch screen and a screen reader can open.',
    pointer: 'The pointer or a finger anywhere over the drawing shows the number of the nearest point. It is only a shorter way to what the table holds.',
    colours: 'The line stays visible in forced colours.',
  },
  examples: {
    week: {
      title: 'A week',
      code: '<LineChart title="Task throughput" summary="17 completed on Sunday" label="Completed tasks per day, from 8 on Monday to 17 on Sunday" labelHeader="Day" valueHeader="Completed" points={[{ label: \'Mon\', value: 8 }, { label: \'Tue\', value: 11 }, { label: \'Wed\', value: 10 }, { label: \'Thu\', value: 14 }, { label: \'Fri\', value: 13 }, { label: \'Sat\', value: 6 }, { label: \'Sun\', value: 17 }]} />',
    },
    gap: {
      title: 'A day without data',
      code: '<LineChart title="Success rate" label="Success rate per day, without data for Tuesday" max={100} points={[{ label: \'Mon\', value: 92 }, { label: \'Tue\', value: null }, { label: \'Wed\', value: 97 }]} />',
    },
  },
} satisfies ComponentDoc
