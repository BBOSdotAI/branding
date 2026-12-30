<!-- en: e08bbda9 -->
## Cần có gì

- React 19 trở lên.
- Một bundler nhận được import CSS từ một gói, như Next.js hoặc Vite.
- Node 22.18 trở lên, chỉ khi dùng dòng lệnh `@88os/cli`.

## Cài gói

```sh
npm install @88os/core
```

## Nạp kiểu dáng và phông chữ

Import kiểu dáng một lần ở gốc của ứng dụng, và nạp ba bộ chữ. Trong Next.js, đó là layout gốc:

<!-- include: layout -->

`styles.css` là bắt buộc. `base.css` thì tùy chọn: nó đặt nền, chữ và viền focus của trang.

Dự án tạo bằng `create-next-app` có file `globals.css` với màu và phông chữ riêng. Chúng thắng `base.css`, nên hãy xóa đi. Nếu dùng Tailwind, trong file chỉ giữ lại dòng này:

```css app/globals.css
@import "tailwindcss";
```

## Khi không dùng Next.js

Import đúng hai file đó ở nơi ứng dụng khởi động:

```tsx src/main.tsx
import '@88os/core/base.css'
import '@88os/core/styles.css'
import { Button } from '@88os/core'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')!).render(<Button variant="primary">Create task</Button>)
```

Rồi nạp phông chữ trong `<head>` của trang:

```html index.html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono&family=Inter:wght@400..600&family=Plus+Jakarta+Sans:wght@500..700&display=swap">
```

## Kiểm tra đã chạy chưa

Đặt một nút lên trang:

```tsx app/page.tsx
import { Button } from '@88os/core'

export default function Page() {
  return <Button variant="primary">Create task</Button>
}
```

Bạn sẽ thấy một nút trắng trên nền tối. Nếu nút trông như chữ thường, `styles.css` chưa được nạp. Nếu chữ giống phông của hệ điều hành, phông chữ chưa được nạp.

Tiếp theo: [dựng trang đầu tiên](/docs/getting-started/quick-start).
