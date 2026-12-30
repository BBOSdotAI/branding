<!-- en: 79f9db7d -->
Trang web này có hai file làm riêng cho AI. Cả hai là văn bản thuần, và chỉ có tiếng Anh.

## `DESIGN.md`

[File DESIGN.md](/DESIGN.md) là cả hệ thống trong một file: các luật, các biến kèm giá trị, các màn hình, và mọi thành phần kèm props, ví dụ và ghi chú về khả năng tiếp cận. Dùng nó khi công cụ không chạy được lệnh.

File này dài. Agent có [dòng lệnh](/docs/ai/cli) hoặc [máy chủ MCP](/docs/ai/mcp) thì đọc từng mục một và cần ít hơn.

## `llms.txt`

[File llms.txt](/llms.txt) là mục lục: mọi trang tài liệu và mọi mục của Thư viện, mỗi thứ có địa chỉ và một dòng mô tả. Nó theo định dạng của [llmstxt.org](https://llmstxt.org). Dùng nó khi AI mở được địa chỉ web và nên tự tìm đường.

## Luôn mới

Cả hai file được viết ra khi trang web được build, từ cùng nguồn với các trang. Đừng giữ một bản trong dự án: nó sẽ cũ đi. Hãy dẫn link tới địa chỉ, hoặc dùng `npx @88os/cli docs`, vốn có nội dung đúng phiên bản của bạn.

## `DESIGN.md` mở đầu thế nào

Mục đầu tiên dặn agent cách làm việc:

<!-- include: design overview -->
