<!-- en: 6da4291d -->
`@88os/cli` trả lời câu hỏi về hệ thống, chép màn hình và kiểm tra code. Con người và agent dùng cùng các lệnh. Nó cần Node 22.18 trở lên.

```sh
npm install -D @88os/cli
```

Trong dự án đã cài, `npx @88os/cli` chạy đúng phiên bản đó, và riêng `88os` dùng được trong script của `package.json`. Khi không có dự án, `npx @88os/cli` tải bản mới nhất.

## Tìm một thứ

```sh
npx @88os/cli list
```

Lệnh in các thành phần theo chủ đề, các màn hình và các mục của văn bản thiết kế. Với `--json`, nó trả về cùng nội dung ở dạng dữ liệu, kèm loại và tình trạng của từng mục, và `delivery`: `package` cho thứ bạn import, `copy` cho thứ mà `add` chép.

## Đọc về nó

```sh
npx @88os/cli docs ApprovalCard
npx @88os/cli docs dos-and-donts
```

Một thành phần, màn hình hoặc mục, ở dạng Markdown. Chữ hoa và dấu gạch nối không quan trọng.

## Chép một màn hình

```sh
npx @88os/cli add run-history
npx @88os/cli add login src/screens
npx @88os/cli add login --print
```

Lệnh ghi một file `.tsx` và một file `.css`, mặc định vào `src/components`, hoặc vào `components` khi không có thư mục `src`. Nó không bao giờ ghi đè. `--print` hiện cả hai file và không ghi gì.

## Chuẩn bị dự án

```sh
npx @88os/cli init
```

Lệnh thêm luật vào `AGENTS.md`, hoặc vào `CLAUDE.md` khi chỉ có file đó: xem [Chỉ dẫn cho agent](/docs/ai/agent-instructions).

## Kiểm tra code

```sh
npx @88os/cli check
npx @88os/cli check src/billing
```

Lệnh đọc từng dòng của các file trong đường dẫn, hoặc trong thư mục hiện tại. Nó tìm màu, tên token, phông chữ, cỡ chữ, khoảng cách, góc bo, bóng đổ, gradient và chuyển động không thuộc thương hiệu, và chỗ thiếu import kiểu dáng.

- Có lỗi thì mã thoát là 1. Chỉ có cảnh báo thì là 0.
- Một comment `os-allow: <reason>` trên cùng dòng sẽ chấp nhận một phát hiện.
- Nó không thấy bố cục, độ tương phản, việc dùng bàn phím hay câu chữ. Không có lỗi không có nghĩa là màn hình đã đúng.

## Phục vụ agent

```sh
npx @88os/cli mcp
```

Lệnh khởi động [máy chủ MCP](/docs/ai/mcp). Bạn không tự chạy lệnh này: công cụ của agent sẽ chạy.

Lệnh nào cũng tự giải thích khi thêm `--help`.
