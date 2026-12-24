import type { Translation } from '../doc-types.ts'
import type { doc as english } from './checkbox.doc.ts'

export const doc = {
  description: 'Bật hoặc tắt một mục. className, style và hidden đi vào thẻ label bao ngoài, ref và mọi prop khác vào input.',
  props: {
    label: 'Chữ bên cạnh ô. Đó là tên của ô, bấm vào chữ cũng đánh dấu ô.',
  },
  guidelines: {
    do: {
      positive: 'Viết nhãn là điều sẽ xảy ra khi đánh dấu: "Báo cho người phụ trách".',
      group: 'Đặt các hộp kiểm liên quan trong một Fieldset có legend.',
    },
    dont: {
      oneOf: 'Không dùng hộp kiểm để chọn một trong vài thứ: hãy dùng nút chọn.',
    },
  },
  a11y: {
    name: 'Chữ bên cạnh ô là tên của ô.',
    touch: 'Trên màn hình cảm ứng, hàng cao ít nhất bằng --os-touch (44px), kể cả khi theme đặt ô điều khiển thấp hơn.',
  },
  examples: {
    notify: 'Hộp kiểm',
  },
  previews: {
    notify: '<Checkbox label="Báo cho người làm qua Telegram" name="notify" defaultChecked />',
  },
} satisfies Translation<typeof english>
