import type { Translation } from '../doc-types.ts'
import type { doc as english } from './pattern.doc.ts'

export const doc = {
  description: 'Sáu họa tiết điểm ảnh cho trang bìa, slide hoặc đường ngăn mục. Mỗi cái một ý nghĩa.',
  props: {
    name: 'matrix là cấu trúc, field là trí tuệ, dither là tính toán, orbital là điều phối, radial là phân phối, cluster là cộng tác.',
  },
  guidelines: {
    do: { meaning: 'Chọn theo điều trang muốn nói, không theo hình dáng họa tiết.' },
    dont: { several: 'Mỗi màn hình nhiều nhất một họa tiết, đặt cạnh chữ, không đặt phía sau. Không dùng cùng particle.' },
  },
  a11y: {
    decoration: 'Trình đọc màn hình bỏ qua nó: hãy nói ý đó bằng chữ.',
    colour: 'Nó mang màu chữ, kể cả khi bật forced colours.',
  },
  examples: {
    meaning: 'Một agent điều khiển các agent khác',
    small: 'Cỡ nhỏ hơn',
  },
} satisfies Translation<typeof english>
