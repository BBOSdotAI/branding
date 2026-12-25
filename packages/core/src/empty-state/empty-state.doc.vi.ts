import type { Translation } from '../doc-types.ts'
import type { doc as english } from './empty-state.doc.ts'

export const doc = {
  description: 'Đứng ở chỗ của nội dung: chưa có gì, hoặc không tải được.',
  props: {
    title: 'Điều đã xảy ra, trong vài chữ.',
    titleAs: 'Cấp của tiêu đề: h2 khi đứng ngay dưới h1 của trang. Hình thức giữ nguyên.',
    icon: 'Một svg có kích thước riêng, thường là 24px. Ẩn nó khỏi trình đọc màn hình bằng aria-hidden.',
    action: 'Việc người dùng có thể làm tiếp.',
  },
  guidelines: {
    do: {
      next: 'Với danh sách trống, nói vì sao trống và nên làm gì tiếp.',
      error: 'Với lỗi, nói rõ điều gì đã xảy ra và dữ liệu có mất không, kèm một nút để thử lại.',
    },
    dont: {
      loading: 'Không hiện khi dữ liệu đang tới: hãy dùng Skeleton.',
    },
  },
  a11y: {
    alert: 'Với lỗi, truyền role="alert" để nó được đọc ngay khi xuất hiện.',
  },
  examples: {
    empty: 'Trống',
    error: 'Lỗi',
  },
  previews: {
    empty: '<EmptyState title="Chưa có công việc nào" action={<Button variant="primary">Tạo công việc</Button>}>Tạo công việc đầu tiên, hoặc gửi một việc cho bot Telegram.</EmptyState>',
    error: '<EmptyState role="alert" title="Chưa tải được công việc" action={<Button>Thử lại</Button>}>Không kết nối được máy chủ. Dữ liệu của bạn vẫn an toàn.</EmptyState>',
  },
} satisfies Translation<typeof english>
