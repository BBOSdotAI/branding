<!-- en: cbba9233 -->
Phần này là tạm thời: phong cách chưa chốt. Ý nghĩa giữ nguyên, hình vẽ có thể đổi.

Biểu tượng là của [Lucide](https://lucide.dev), mỗi ý nghĩa một biểu tượng. Import từ `lucide-react`, gói mà bạn cài cạnh gói thành phần:

```sh
npm install lucide-react
```

```tsx
import { Button } from '@88os/core'
import { Plus, X } from 'lucide-react'

<Button><Plus size={16} aria-hidden /> Create task</Button>
<Button iconOnly aria-label="Close"><X size={16} aria-hidden /></Button>
```

- Biểu tượng đứng cạnh chữ chỉ để trang trí: ẩn nó khỏi trình đọc màn hình bằng `aria-hidden`.
- Nút chỉ có biểu tượng thì cần tên: `iconOnly` khiến `aria-label` thành bắt buộc.
- Với ý nghĩa không có trong bảng, dùng biểu tượng Lucide nào cũng được. Trong cả sản phẩm, mỗi ý nghĩa chỉ dùng một biểu tượng.
