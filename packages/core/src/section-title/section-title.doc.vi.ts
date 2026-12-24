import type { Translation } from '../doc-types.ts'
import type { doc as english } from './section-title.doc.ts'

export const doc = {
  description: 'Mở đầu một phần của bộ slide hoặc bài viết: dòng chữ nhỏ, tiêu đề, và họa tiết đặt bên cạnh.',
  props: {
    title: 'Tiêu đề.',
    eyebrow: 'Nằm trên tiêu đề, ví dụ số thứ tự của phần.',
    pattern: 'Họa tiết đặt cạnh chữ. Không có thì chỉ có chữ.',
    titleAs: 'Cấp của tiêu đề, cũng quyết định cỡ chữ.',
  },
  guidelines: {
    do: { level: 'Theo đúng thứ tự cấp tiêu đề trên trang.' },
    dont: { many: 'Mỗi màn hình chỉ một tiêu đề mục có họa tiết, không phải mục nào cũng có.' },
  },
  a11y: {
    heading: 'Tiêu đề là heading thật; trình đọc màn hình bỏ qua họa tiết.',
    narrow: 'Ở chỗ hẹp, họa tiết xuống dưới chữ nên không che gì.',
  },
  examples: {
    part: 'Một phần của bộ slide',
  },
  previews: {
    part: '<SectionTitle eyebrow="Phần 2" title="Một agent điều phối cả nhóm" pattern="orbital" />',
  },
} satisfies Translation<typeof english>
