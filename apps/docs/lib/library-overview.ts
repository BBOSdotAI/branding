import type { CardItem } from '@/lib/library-cards'

/** How much of the grid a card takes. */
export type CardSize = 'wide' | 'tall' | 'big'

/** What the first page shows of each kind, in sizes that suit it. A kind that is not here is shown whole. */
const BEST: Partial<Record<CardItem['kind'], [slug: string, size?: CardSize][]>> = {
  primitive: [['button', 'wide'], ['switch'], ['menu', 'tall'], ['slider'], ['tabs'], ['checkbox'], ['dialog', 'wide'], ['select'], ['progress']],
  component: [['run-timeline', 'big'], ['line-chart'], ['agent-card'], ['task-card'], ['tool-call'], ['approval-card'], ['kpi-tile'], ['usage-meter'], ['kanban-board']],
  screen: [['task-dashboard', 'big'], ['login'], ['ai-chat'], ['settings-form'], ['run-history'], ['kanban-board'], ['agent-approval'], ['telegram-mini-app'], ['landing-hero']],
  motion: [['particle-canvas', 'wide'], ['reveal', 'wide']],
}

export type Shown = { item: CardItem, size?: CardSize }

export function overviewOf(kind: CardItem['kind'], items: CardItem[]): Shown[] {
  const best = BEST[kind]
  return best ? best.map(([slug, size]) => ({ item: items.find((item) => item.slug === slug)!, size })) : items.map((item) => ({ item }))
}
