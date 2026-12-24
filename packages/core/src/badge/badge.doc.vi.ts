import type { Translation } from '../doc-types.ts'
import type { doc as english } from './badge.doc.ts'

export const doc = {
  description: 'Trạng thái của một công việc.',
  props: {
    status: 'Quyết định màu chấm và nhãn tiếng Anh.',
    as: 'Dùng h2 ở đầu cột của bảng kanban.',
  },
  guidelines: {
    do: { words: 'Luôn giữ chữ: chấm mang màu, chữ mang nghĩa.' },
    dont: { priority: 'Không dùng trạng thái để chỉ mức ưu tiên: P0 không có nghĩa là Bị chặn.' },
  },
  a11y: {
    color: 'Màu không bao giờ là tín hiệu duy nhất.',
  },
  examples: {
    all: 'Trạng thái công việc',
    translated: 'Bằng ngôn ngữ khác',
  },
  previews: {
    all: '<><StatusBadge status="backlog">Chờ xếp lịch</StatusBadge><StatusBadge status="progress">Đang làm</StatusBadge><StatusBadge status="done">Hoàn thành</StatusBadge></>',
  },
} satisfies Translation<typeof english>
