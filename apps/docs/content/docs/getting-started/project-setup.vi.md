<!-- en: 3cab2650 -->
Các bước dưới đây giữ cho dự án theo đúng hệ thống, kể cả khi người mới hoặc agent làm việc trên đó.

## Cài dòng lệnh

```sh
npm install -D @88os/cli
```

Khi là dev dependency, `npx @88os/cli` chạy đúng phiên bản của dự án. Giữ nó cùng phiên bản với `@88os/core`: hai gói được phát hành cùng nhau.

## Báo cho các agent

```sh
npx @88os/cli init
```

Lệnh thêm một mục chứa luật vào `AGENTS.md`, hoặc vào `CLAUDE.md` khi chỉ có file đó. Nó không sửa file nào khác, và không làm gì khi mục đó đã có. Hãy commit file này. [Chỉ dẫn cho agent](/docs/ai/agent-instructions) cho biết phải làm gì với công cụ không đọc file đó.

## Dọn những gì bản khởi tạo mang theo

Màu và phông chữ của dự án khởi tạo xung đột với các biến. Trong dự án mới từ `create-next-app`, `npx @88os/cli check` tìm thấy chúng ở `app/globals.css` và `app/page.tsx`: hãy xóa, hoặc thay cả trang.

Trong dự án đã có CSS, hãy nạp CSS đó trong một layer, nếu không nó đè lên các thành phần:

```css
@import "legacy.css" layer(base);
```

## Kiểm tra trong CI

Thêm một script vào `package.json`, và chạy nó ở nơi bạn chạy test:

```json package.json
{
  "scripts": {
    "check:brand": "88os check"
  }
}
```

Lệnh thoát với mã 1 khi có lỗi. Chỉ có cảnh báo thì vẫn qua. Một comment `os-allow: <reason>` trên cùng dòng sẽ chấp nhận một phát hiện, như màu logo của đối tác.

## Đặt ngôn ngữ và theme

Cả hai nằm trên `<html>`:

```tsx
<html lang="vi" data-theme="light">
```

- `lang` là ngôn ngữ của nội dung. Những chữ mà thành phần tự viết là tiếng Anh: hãy truyền chữ của bạn qua `labels`, hoặc qua prop mà trang của nó nêu tên.
- `data-theme` là `light` hoặc `dark`. Không có thuộc tính này thì theme là tối. [Tối và sáng](/docs/theming/dark-and-light) chỉ cách làm theo cài đặt của người đọc.
