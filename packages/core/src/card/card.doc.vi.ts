import type { Translation } from '../doc-types.ts'
import type { doc as english } from './card.doc.ts'

export const doc = {
  description: 'Một khối nội dung trên nền riêng: tiêu đề, mô tả, nội dung và hành động.',
  props: {
    title: 'Tiêu đề của thẻ.',
    titleAs: 'Cấp của tiêu đề. Hình thức giữ nguyên.',
    status: 'Nằm trên tiêu đề, ví dụ một AgentStatus.',
    description: 'Đoạn chữ mờ, ngắn, dưới tiêu đề.',
    actions: 'Hàng nút và liên kết ở cuối thẻ.',
    as: 'Thẻ HTML của thẻ nội dung.',
  },
  guidelines: {
    do: {
      oneThing: 'Mỗi thẻ chứa một thứ, nhiều nhất một hành động nổi bật.',
      level: 'Đặt titleAs để các tiêu đề của trang đi đúng thứ tự cấp.',
    },
    dont: {
      nest: 'Không đặt thẻ trong thẻ.',
      red: 'Không tô đỏ cả thẻ: tô nhãn, viền mảnh hoặc biểu tượng.',
    },
  },
  a11y: {
    article: 'Thẻ là một article. Với as="div" nó không có vai trò riêng.',
  },
  examples: {
    content: 'Thẻ nội dung',
  },
  previews: {
    content: '<Card title="AgentOS" description="Một nơi để ra lệnh. Các agent chạy trên đám mây phía sau." actions={<ButtonLink href="#agentos">Xem chi tiết</ButtonLink>} />',
  },
} satisfies Translation<typeof english>
