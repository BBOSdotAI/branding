import type { Translation } from '../doc-types.ts'
import type { doc as english } from './cloud-computer-card.doc.ts'

export const doc = {
  description: 'Một máy đang dùng bao nhiêu: CPU, bộ nhớ và ổ lưu trữ.',
  props: {
    name: 'Tên máy.',
    cpu: 'Mức dùng theo phần trăm, từ 0 đến 100. null hoặc undefined khi chưa biết.',
    memory: 'Như cpu.',
    storage: 'Như cpu.',
    labels: 'Chữ của bạn. unknown mặc định là n/a.',
    icon: 'Một svg có sẵn kích thước, đứng cạnh tên.',
    titleAs: 'Cấp của tiêu đề. Hình thức không đổi.',
  },
  guidelines: {
    do: { unknown: 'Truyền null khi chưa biết giá trị: thanh trống sẽ bị đọc là 0.' },
    dont: { colour: 'Không tô màu thanh đầy: con số đã nói rồi.' },
  },
  a11y: {
    bar: 'Mỗi thanh mang tên thứ nó đo và đọc được giá trị. Phần trăm được viết ngay cạnh.',
  },
  examples: {
    basic: 'Máy tính đám mây',
    unknown: 'Có một giá trị chưa biết',
  },
} satisfies Translation<typeof english>
