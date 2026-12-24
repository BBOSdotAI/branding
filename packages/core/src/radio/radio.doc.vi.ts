import type { Translation } from '../doc-types.ts'
import type { doc as english } from './radio.doc.ts'

export const doc = {
  description: 'Một lựa chọn trong vài mục. className, style và hidden đi vào thẻ label bao ngoài, ref và mọi prop khác vào input.',
  props: {
    label: 'Chữ bên cạnh nút. Đó là tên của nút, bấm vào chữ cũng chọn.',
    name: 'Các nút chọn cùng name là một lựa chọn.',
  },
  guidelines: {
    do: {
      group: 'Đặt các nút của một lựa chọn trong một Fieldset, legend nói rõ đang chọn gì.',
      preset: 'Chọn sẵn mục an toàn nhất bằng defaultChecked.',
    },
    dont: {
      long: 'Không dùng nút chọn cho danh sách dài: hãy dùng Select.',
    },
  },
  a11y: {
    arrows: 'Phím mũi tên di chuyển trong nhóm và Tab rời khỏi nhóm, đúng như trình duyệt.',
    touch: 'Trên màn hình cảm ứng, hàng cao ít nhất bằng --os-touch (44px), kể cả khi theme đặt ô điều khiển thấp hơn.',
  },
  examples: {
    scope: 'Nút chọn',
  },
  previews: {
    scope: '<Fieldset legend="Hiện công việc"><Radio label="Việc của tôi" name="scope" value="mine" defaultChecked /><Radio label="Cả nhóm" name="scope" value="team" /></Fieldset>',
  },
} satisfies Translation<typeof english>
