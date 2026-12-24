import type { Translation } from '../doc-types.ts'
import type { doc as english } from './line-chart.doc.ts'

export const doc = {
  description: 'Một con số theo thời gian, vẽ thành đường, kèm bảng số liệu bên dưới.',
  props: {
    title: 'Thứ đang được đếm.',
    summary: 'Con số cần đọc đầu tiên.',
    label: 'Lời hình vẽ nói với trình đọc màn hình, nên bắt buộc: nêu con số, khoảng thời gian và xu hướng.',
    points: 'Xếp theo thời gian. Giá trị từ 0 trở lên; null là chỗ đứt của đường. Nhãn càng dài thì càng ít nhãn hiện dưới hình.',
    max: 'Đỉnh của trục y, ví dụ 100 cho phần trăm. Nếu không có, lấy một số tròn lớn hơn giá trị lớn nhất.',
    dataLabel: 'Lời của bạn cho dòng mở bảng.',
    labelHeader: 'Tiêu đề cột nhãn trong bảng, ví dụ Ngày.',
    valueHeader: 'Tiêu đề cột giá trị trong bảng.',
  },
  guidelines: {
    do: { summary: 'Ghi số mới nhất hoặc tổng vào summary, để không ai phải đọc nó từ đường vẽ.' },
    dont: { series: 'Không dùng để so nhiều chuỗi hay các lượng không liên quan: nó chỉ vẽ một đường theo thời gian.' },
  },
  a11y: {
    table: 'Cùng số liệu đó nằm trong một bảng, mở được bằng bàn phím, màn hình cảm ứng và trình đọc màn hình.',
    colours: 'Đường vẫn nhìn thấy khi bật forced colours.',
  },
  examples: {
    week: 'Một tuần',
    gap: 'Một ngày không có số liệu',
  },
} satisfies Translation<typeof english>
