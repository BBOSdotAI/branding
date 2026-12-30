<!-- en: 21701678 -->
Có hai theme, tối và sáng. Tối là mặc định. Cả hai đều tạm thời, cho đến khi nền tảng được chốt.

## Chọn theme

Đặt `data-theme` trên `<html>`:

```tsx
<html lang="en" data-theme="light">
```

Nó đổi các biến, các điều khiển gốc của trình duyệt và thanh cuộn.

## Theo cài đặt của người đọc

Gói không tự theo hệ điều hành, vì nhiều sản phẩm chỉ có một phong cách. Muốn theo, hãy đặt thuộc tính trước khi trang được vẽ. Trong Next.js, đặt một script vào layout gốc:

```tsx app/layout.tsx
const followSystem = "document.documentElement.dataset.theme = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'"

// suppressHydrationWarning: the script sets data-theme before React starts.
<html lang="en" suppressHydrationWarning>
  <body>
    <script dangerouslySetInnerHTML={{ __html: followSystem }} />
    {children}
  </body>
</html>
```

Nếu bạn có thêm nút đổi theme, hãy lưu lựa chọn và đọc nó trong cùng script đó.

## Một phần của trang

Một phần của trang có thể mang theme kia. Nó cần nền và màu chữ riêng, vì hai thứ đó được kế thừa từ trang:

```tsx
<section data-theme="light" style={{ background: 'var(--os-bg)', color: 'var(--os-text)' }}>
```

Mọi thứ mở ra bên trên trang, như `Dialog`, `Menu` hay `Toaster`, đều mở trong `<body>`, nên lấy theme của trang. Truyền `container` để mở bên trong phần ấy.

## Kiểm tra cả hai

Độ tương phản được kiểm tra cho cả hai theme: 4.5:1 cho chữ, 3:1 cho chấm và viền của điều khiển. Màu do bạn thêm cũng cần kiểm tra như vậy. Trong Thư viện, mọi bản xem trước đều có nút đổi theme.

Để tự làm một theme, xem [Tạo theme](/docs/customization/theming).
