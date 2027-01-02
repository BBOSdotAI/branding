import type { Translation } from '../doc-types.ts'
import type { doc as english } from './tabs.doc.ts'

export const doc = {
  description: 'Một cách xem khác của cùng dữ liệu: mỗi lần một bảng, chọn từ một hàng thẻ.',
  props: {
    tabs: 'Mỗi mục là một thẻ và bảng của nó. Bảng không hiện thì không nằm trên trang, nên chữ đã gõ trong đó sẽ mất.',
    label: 'Đặt tên cho hàng thẻ với trình đọc màn hình, nên bắt buộc.',
    value: 'Thẻ đang mở, khi dự án tự giữ giá trị này.',
    defaultValue: 'Thẻ mở ở lần hiển thị đầu.',
    onValueChange: 'Được gọi khi người dùng chọn một thẻ.',
    look: 'Một nền trượt phía sau thẻ đang mở, hoặc một vạch bên dưới cho hàng thẻ ở đầu trang.',
  },
  guidelines: {
    do: { same: 'Dùng thẻ cho các cách xem cùng một dữ liệu: Bảng, Danh sách, Dòng thời gian.' },
    dont: {
      pages: 'Không dùng thẻ để đổi trang hay đổi URL: hãy dùng liên kết.',
      typing: 'Không chia một biểu mẫu ra nhiều thẻ: chữ đã gõ trong một bảng sẽ mất khi mở bảng khác.',
    },
  },
  a11y: {
    keyboard: 'Phím Tab đến thẻ đang mở, các phím mũi tên, Home và End đổi thẻ, và Tab đi tiếp vào bảng của nó.',
    contrast: 'Thẻ đang mở có nền riêng, và có viền bao quanh ở chế độ tương phản cao.',
  },
  examples: {
    views: 'Các cách xem công việc',
  },
  previews: {
    views: '<Tabs label="Cách xem công việc" tabs={[{ value: \'board\', label: \'Bảng\', content: \'Nội dung bảng\' }, { value: \'list\', label: \'Danh sách\', content: \'Nội dung danh sách\' }]} />',
  },
} satisfies Translation<typeof english>
