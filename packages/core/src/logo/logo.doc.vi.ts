import type { Translation } from '../doc-types.ts'
import type { doc as english } from './logo.doc.ts'

export const doc = {
  description: 'Dấu chấm tròn và chữ 88OS. font-size chỉnh cỡ, color chỉnh màu.',
  props: {
    markOnly: 'Chỉ dấu chấm tròn, cho chỗ hẹp hoặc ô vuông. Trình đọc màn hình vẫn đọc được chữ.',
  },
  guidelines: {
    do: { space: 'Chừa khoảng trống xung quanh ít nhất bằng chiều cao chữ "8", và giữ tương phản cao: sáng trên tối hoặc tối trên sáng.' },
    dont: { redraw: 'Không uốn, viền hay phát sáng logo, và không dựng cái khác từ phông chữ hay dấu chấm.' },
  },
  a11y: {
    name: 'Dấu chỉ để trang trí: trình đọc màn hình đọc 88OS một lần.',
    link: 'Khi logo là liên kết, cho liên kết chiều cao bằng một nút điều khiển, như brand của TopBar.',
  },
  examples: {
    sizes: 'Nhỏ, lớn và chỉ dấu',
    bar: 'Trong thanh trên cùng',
  },
} satisfies Translation<typeof english>
