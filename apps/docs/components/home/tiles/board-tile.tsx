import { KanbanBoard, type Priority, type Status, TaskCard } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { Link } from '@/i18n/navigation'

const BOARD: { status: Status, cards: [title: string, id: string, priority: Priority, owner: string, due: string][] }[] = [
  { status: 'todo', cards: [['Shoot the new lamp', 'T-41', 'p2', 'Lan', 'Due Fri'], ['Update the size guide', 'T-42', 'p3', 'Mike', 'Due Mon']] },
  { status: 'progress', cards: [['January price list', 'T-38', 'p1', 'Tuan', 'Due today'], ['Fix stock sync', 'T-40', 'p0', 'Lan', 'Due Thu']] },
  { status: 'done', cards: [['Homepage copy', 'T-35', 'p2', 'Mike', 'Done 27 Dec'], ['Reply to 3 reviews', 'T-36', 'p3', 'Tuan', 'Done 26 Dec']] },
]

const styles = stylex.create({
  board: { width: '100%', maxWidth: '800px' },
})

export function BoardTile() {
  return (
    <KanbanBoard
      label="Tasks of a shop"
      {...stylex.props(styles.board)}
      columns={BOARD.map(({ status, cards }) => ({
        status,
        cards: cards.map(([title, id, priority, owner, due]) => (
          <TaskCard key={id} taskId={id} priority={priority} owner={owner} due={due}><Link href="/library/component/task-card">{title}</Link></TaskCard>
        )),
      }))}
    />
  )
}
