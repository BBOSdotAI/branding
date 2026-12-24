import type { Translation } from '../doc-types.ts'
import type { doc as english } from './kanban-board.doc.ts'

export const doc = {
  description: 'Mỗi trạng thái một cột, kèm số lượng. Bảng cuộn ngang, trang thì không.',
  props: {
    label: 'Đặt tên cho bảng với trình đọc màn hình, nên bắt buộc.',
    columns: 'Các cột theo thứ tự, mỗi trạng thái một cột. Đặt key cho từng card. statusLabel là chữ của riêng bạn cho trạng thái.',
  },
  guidelines: {
    do: {
      all: 'Có cột cho mọi trạng thái đang dùng, kể cả Blocked.',
      cards: 'Dùng TaskCard không có status: tiêu đề cột đã hiện trạng thái.',
    },
    dont: { particles: 'Không đặt particle phía sau bảng.' },
  },
  a11y: {
    keyboard: 'Bảng nhận được tiêu điểm, và các phím mũi tên cuộn nó.',
    headings: 'Mỗi cột bắt đầu bằng một tiêu đề nêu trạng thái.',
    move: 'Bảng không có kéo thả. Muốn chuyển card, hãy đưa cho người dùng một nút hoặc menu.',
  },
  examples: {
    sprint: 'Bảng sprint',
  },
  previews: {
    sprint: '<KanbanBoard label="Bảng sprint" columns={[{ status: \'todo\', statusLabel: \'Cần làm\', cards: [<TaskCard key="42" taskId="TASK-042" priority="p1" priorityLabel="P1 Cao" due="Hạn 24/12" owner="@member"><a href="#task-042">UX giao việc trên Telegram</a></TaskCard>] }, { status: \'done\', statusLabel: \'Hoàn thành\', cards: [] }]} />',
  },
} satisfies Translation<typeof english>
