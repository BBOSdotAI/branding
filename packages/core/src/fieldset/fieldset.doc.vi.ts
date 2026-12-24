import type { Translation } from '../doc-types.ts'
import type { doc as english } from './fieldset.doc.ts'

export const doc = {
  description: 'Một nhóm hộp kiểm hoặc nút chọn có tên, xếp thành hàng và tự xuống dòng.',
  props: {
    legend: 'Tên của nhóm, luôn hiển thị.',
  },
  guidelines: {
    do: {
      question: 'Đặt tên theo nội dung của nhóm: "Hiện công việc", "Cần duyệt đối với".',
      lock: 'Dùng disabled để khóa mọi ô bên trong cùng lúc. Ô bị khóa không được gửi theo biểu mẫu, nên chỉ khóa sau khi đã đọc giá trị.',
    },
    dont: {
      single: 'Không bọc một hộp kiểm đơn lẻ: chữ của nó là đủ.',
    },
  },
  a11y: {
    group: 'Trình đọc màn hình đọc legend cùng với các ô trong nhóm.',
  },
  examples: {
    group: 'Nhóm hộp kiểm',
  },
  previews: {
    group: '<Fieldset legend="Thông báo"><Checkbox label="Đến hạn ngày mai" defaultChecked /><Checkbox label="Chờ duyệt" /></Fieldset>',
  },
} satisfies Translation<typeof english>
