import type { LineChart, Pagination, RunTimeline, UsageMeter } from '@88os/core'
import { type ComponentProps, cloneElement, type ReactElement, useState } from 'react'

type Any = ReactElement<any>
type Turn = (example: Any, turn: number) => ReactElement

const pick = <T,>(list: readonly T[], turn: number) => list[turn % list.length]

/** The docs show a page that stays. Here it goes where the reader presses. */
function Paged({ example }: { example: ReactElement<ComponentProps<typeof Pagination>> }) {
  const [page, setPage] = useState(example.props.page)
  return cloneElement(example, { page, onPageChange: setPage })
}

/** How an example looks at each turn, for components that move when their props change. Turn 0 is the example as it is written. */
export const TURNS: Record<string, Turn> = {
  'agent-card': (example, turn) => cloneElement(example, { state: pick(['running', 'waiting', 'done'], turn) }),
  button: (example, turn) => {
    const [first, ...others] = example.props.children
    return <>{cloneElement(first, { key: 'first', loading: turn % 2 === 1 })}{others}</>
  },
  'cloud-computer-card': (example, turn) => cloneElement(example, pick([{}, { cpu: 74, memory: 81 }, { cpu: 12, memory: 46 }], turn)),
  'kpi-tile': (example, turn) => {
    const more = pick([0, 3, 7, 12], turn)
    return cloneElement(example, { value: String(Number(example.props.value) + more), change: example.props.change.replace('8', String(8 + more)) })
  },
  'line-chart': (example: ReactElement<ComponentProps<typeof LineChart>>, turn) => {
    // The first and the last day stay: the title of the chart is about them.
    const days = pick([null, [0, 5, 2, 9, 4, 12], [0, 15, 12, 7, 11, 9]], turn)
    return days ? cloneElement(example, { points: example.props.points.map((point, day) => (days[day] ? { ...point, value: days[day] } : point)) }) : example
  },
  pagination: (example) => <Paged example={example} />,
  'particle-canvas': (example, turn) => cloneElement(example, { mode: pick(['wave', 'orbit', 'sphere', 'attract'], turn) }),
  progress: (example, turn) => cloneElement(example, { value: pick([64, 91, 27], turn) }),
  reveal: (example, turn) => cloneElement(example, { key: turn }),
  'run-timeline': (example: ReactElement<ComponentProps<typeof RunTimeline>>, turn) => {
    const now = pick([['approval', 'running'], ['running', 'running'], ['done', 'running'], ['done', 'done']] as const, turn)
    const last = example.props.events.length - now.length
    return cloneElement(example, { events: example.props.events.map((event, index) => (index < last ? event : { ...event, state: now[index - last] })) })
  },
  'task-card': (example, turn) => cloneElement(example, { status: pick(['progress', 'review', 'done'], turn) }),
  'task-progress': (example, turn) => cloneElement(example, { done: pick([3, 4, 5], turn) }),
  'usage-meter': (example: ReactElement<ComponentProps<typeof UsageMeter>>, turn) => cloneElement(example, {
    parts: example.props.parts.map((part, index) => (index === 2 && part.tokens ? { ...part, tokens: part.tokens + pick([0, 21300, 48600], turn) } : part)),
  }),
}
