<!-- en: c72d7da4 -->
88OS là hệ điều hành cho công việc do con người và AI agent cùng làm. Trang này là hệ thống thiết kế của nó: những phần dùng để dựng mọi sản phẩm 88OS, và các luật giữ cho chúng nhất quán.

Tài liệu viết cho hai loại người đọc. Con người đọc các trang này. Agent đọc cùng nội dung đó qua dòng lệnh, qua MCP hoặc trong một file.

## Ở đây có gì

| Phần | Là gì |
|---|---|
| [Thư viện](/library) | Mọi mục, chạy thật, kèm mã, props và luật sử dụng |
| `@88os/core` | Các thành phần React, kiểu dáng của chúng và các biến `--os-*`, trên npm |
| `@88os/cli` | Tài liệu, màn hình để chép, lệnh kiểm tra thương hiệu và máy chủ MCP, trên npm |
| [File DESIGN.md](/DESIGN.md) | Mọi luật và thành phần trong một file, dành cho AI |

Thư viện trả lời "mục này làm gì, dùng thế nào?". Phần tài liệu trả lời "cả hệ thống hoạt động ra sao?".

## Điều gì chưa chốt

Nền tảng thị giác là tạm thời: màu, phông chữ, khoảng cách, góc bo và chuyển động vẫn có thể đổi. Tên biến và cách thành phần dùng biến được định để giữ nguyên. Hãy dựng bằng thành phần và biến, thì khi nền tảng đổi bạn không phải sửa code.

Cả hai gói đang ở phiên bản 0.x, nên một bản minor có thể đổi thứ bạn đang dùng. [Nhật ký thay đổi](/changelog) ghi rõ đã đổi gì.

## Bắt đầu từ đâu

- Để dựng một trang: [Cài đặt](/docs/getting-started/installation), rồi [Bắt đầu nhanh](/docs/getting-started/quick-start).
- Để chuẩn bị dự án cho cả nhóm và các agent: [Thiết lập dự án](/docs/getting-started/project-setup).
- Để đổi giao diện: [Tạo theme](/docs/customization/theming).
- Để đưa luật cho AI: [Chỉ dẫn cho agent](/docs/ai/agent-instructions).
