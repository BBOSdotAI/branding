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
    pointer: 'Đưa con trỏ hoặc ngón tay lên hình vẽ thì thấy số của điểm gần nhất. Đây chỉ là lối tắt, bảng vẫn có đủ các số.',
    colours: 'Đường vẫn nhìn thấy khi bật forced colours.',
  },
  examples: {
    week: 'Một tuần',
    gap: 'Một ngày không có số liệu',
  },
  previews: {
    week: '<LineChart title="Số việc hoàn thành" summary="17 việc hoàn thành vào Chủ nhật" label="Số việc hoàn thành mỗi ngày, từ 8 vào Thứ hai đến 17 vào Chủ nhật" labelHeader="Ngày" valueHeader="Hoàn thành" dataLabel="Xem số liệu" points={[{ label: \'T2\', value: 8 }, { label: \'T3\', value: 11 }, { label: \'T4\', value: 10 }, { label: \'T5\', value: 14 }, { label: \'T6\', value: 13 }, { label: \'T7\', value: 6 }, { label: \'CN\', value: 17 }]} />',
    gap: '<LineChart title="Tỷ lệ thành công" label="Tỷ lệ thành công mỗi ngày, thiếu số liệu Thứ ba" dataLabel="Xem số liệu" labelHeader="Mốc" valueHeader="Giá trị" max={100} points={[{ label: \'T2\', value: 92 }, { label: \'T3\', value: null }, { label: \'T4\', value: 97 }]} />',
  },
} satisfies Translation<typeof english>
