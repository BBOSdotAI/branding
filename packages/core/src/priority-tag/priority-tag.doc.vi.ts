import type { Translation } from '../doc-types.ts'
import type { doc as english } from './priority-tag.doc.ts'

export const doc = {
  description: 'Mức quan trọng của một công việc.',
  props: {
    priority: 'Quyết định màu và nhãn tiếng Anh.',
  },
  guidelines: {
    do: { words: 'Khi thay chữ, giữ số P: người ta so các công việc bằng số đó.' },
    dont: { status: 'Không dùng để chỉ công việc đang ở bước nào: hãy dùng StatusBadge.' },
  },
  a11y: {
    color: 'Chữ đã nói mức ưu tiên, nên màu không phải tín hiệu duy nhất.',
  },
  examples: {
    all: 'Mức ưu tiên của công việc',
    translated: 'Bằng ngôn ngữ khác',
  },
  previews: {
    all: '<><PriorityTag priority="p0">P0 Nghiêm trọng</PriorityTag><PriorityTag priority="p1">P1 Cao</PriorityTag><PriorityTag priority="p2">P2 Bình thường</PriorityTag><PriorityTag priority="p3">P3 Thấp</PriorityTag></>',
  },
} satisfies Translation<typeof english>
