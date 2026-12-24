import type { Translation } from '../doc-types.ts'
import type { doc as english } from './kpi-tile.doc.ts'

export const doc = {
  description: 'Một con số đáng chú ý, và mức thay đổi của nó.',
  props: {
    label: 'Đang đếm cái gì.',
    value: 'Con số, do dự án tự định dạng.',
    change: 'Nó thay đổi ra sao, và so với kỳ nào.',
  },
  guidelines: {
    do: { period: 'Nói rõ mức thay đổi được so với kỳ nào.' },
    dont: { colour: 'Không tô màu cho tăng hay giảm: nhiều hơn chưa chắc là tốt hơn.' },
  },
  a11y: {
    order: 'Nó được đọc theo đúng thứ tự hiển thị: cái đang đếm, con số, mức thay đổi.',
  },
  examples: {
    basic: 'Con số và mức thay đổi',
    alone: 'Chỉ có con số',
  },
  previews: {
    basic: '<KpiTile label="Việc đang mở" value="128" change="+8 so với tuần trước" />',
    alone: '<KpiTile label="Bị chặn" value={6} />',
  },
} satisfies Translation<typeof english>
