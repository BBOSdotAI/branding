import type { Translation } from '../doc-types.ts'
import type { doc as english } from './page-header.doc.ts'

export const doc = {
  description: 'Mở đầu nội dung của trang: tiêu đề, một dòng ghi chú nhỏ hoặc các hành động, và một hàng bộ lọc.',
  props: {
    title: 'h1 của trang.',
    titleAs: 'h2 khi trang đã có h1, như quanh một ví dụ. Hình thức giữ nguyên.',
    note: 'Một dòng nhỏ cạnh tiêu đề: khoảng thời gian, số lượng, “Dữ liệu ví dụ”.',
    filters: 'Một hàng dưới tiêu đề, cho những thứ thu hẹp nội dung bên dưới.',
  },
  guidelines: {
    do: { first: 'Đặt đầu tiên trong main, dưới TopBar. children là các hành động của trang, nằm ở đầu kia của tiêu đề.' },
    dont: { twice: 'Không đặt hai cái trên một trang: mỗi cái giữ một h1. Một phần của trang có h2 riêng.' },
  },
  a11y: {
    heading: 'Tiêu đề là h1 của trang. header nằm trong main không phải là landmark.',
    narrow: 'Trên màn hình hẹp, ghi chú, hành động và bộ lọc xuống dòng riêng.',
  },
  examples: {
    note: 'Kèm ghi chú',
    actions: 'Kèm một hành động và một bộ lọc',
  },
  previews: {
    note: '<PageHeader titleAs="h2" title="Lịch sử chạy" note="Dữ liệu ví dụ" />',
    actions: '<PageHeader titleAs="h2" title="Công việc" filters={<Select label="Trạng thái" defaultValue="all"><option value="all">Mọi trạng thái</option></Select>}><Button variant="primary">Tạo công việc</Button></PageHeader>',
  },
} satisfies Translation<typeof english>
