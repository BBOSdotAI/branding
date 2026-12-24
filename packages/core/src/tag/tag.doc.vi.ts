import type { Translation } from '../doc-types.ts'
import type { doc as english } from './tag.doc.ts'

export const doc = {
  description: 'Một nhãn trung tính, như dự án, nhóm hay phiên bản. Nó cũng đánh dấu việc quá hạn.',
  props: {
    overdue: 'Đã quá hạn: nhãn đảo màu.',
  },
  guidelines: {
    do: { words: 'Với nhãn quá hạn, chữ phải nói trễ bao lâu, ví dụ "Trễ 2 ngày".' },
    dont: { status: 'Không dùng cho trạng thái hay mức ưu tiên: hãy dùng StatusBadge hoặc PriorityTag.' },
  },
  a11y: {
    color: 'Chữ mang nghĩa, không phải hình thức.',
  },
  examples: {
    labels: 'Các nhãn',
    overdue: 'Quá hạn',
  },
  previews: {
    overdue: '<Tag overdue>Quá hạn 2 ngày</Tag>',
  },
} satisfies Translation<typeof english>
