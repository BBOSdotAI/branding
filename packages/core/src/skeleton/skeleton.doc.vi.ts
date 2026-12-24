import type { Translation } from '../doc-types.ts'
import type { doc as english } from './skeleton.doc.ts'

export const doc = {
  description: 'Các thanh giữ chỗ cho nội dung sắp tới để trang không bị nhảy.',
  props: {
    label: 'Đang tải gì, dành cho trình đọc màn hình: "Đang tải công việc".',
    lines: 'Số thanh.',
  },
  guidelines: {
    do: {
      shape: 'Đặt ở chỗ nội dung sẽ hiện, ví dụ bên trong một Card.',
    },
    dont: {
      unknown: 'Không dùng khi chưa biết hình dạng kết quả, ví dụ trong lúc agent đang làm.',
    },
  },
  a11y: {
    status: 'Đây là một status kèm chữ không hiển thị. Không phải trình đọc màn hình nào cũng đọc status xuất hiện cùng lúc với chữ của nó.',
    motion: 'Khi người dùng giảm chuyển động, các thanh không nhấp nháy.',
  },
  examples: {
    card: 'Đang tải',
  },
  previews: {
    card: '<Card><Skeleton label="Đang tải công việc" /></Card>',
  },
} satisfies Translation<typeof english>
