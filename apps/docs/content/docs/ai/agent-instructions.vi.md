<!-- en: 44120e78 -->
Agent không theo thương hiệu khi không ai bảo. Có ba cách để bảo nó, xếp từ đầy đủ nhất đến ít đầy đủ nhất.

## Trong dự án

```sh
npx @88os/cli init
```

Lệnh thêm một mục vào `AGENTS.md`, file mà phần lớn agent viết code tự đọc. Khi dự án chỉ có `CLAUDE.md`, mục đó vào file này. Các luật nói cần chạy lệnh nào trước khi làm, làm gì khi thiếu một thứ, và kiểm tra gì trước khi báo xong.

Agent có thêm [máy chủ MCP](/docs/ai/mcp) thì dùng công cụ của nó để có cùng câu trả lời.

## Trong công cụ không có dòng lệnh

Dán đoạn này vào phần chỉ dẫn của dự án hoặc của cuộc trò chuyện:

<!-- include: agent-rules -->

Công cụ không mở được địa chỉ web thì cần chính file đó: chép [file DESIGN.md](/DESIGN.md) vào cuộc trò chuyện, bằng nút ở cuối trang này.

## Trong một yêu cầu

Câu lệnh mẫu. Đổi nội dung cho đúng dự án của bạn.

```text Bảng tổng quan
Đọc https://branding.88os.ai/DESIGN.md, rồi làm một trang tổng quan cho dự án này: 4 KPI, một biểu đồ đường và một bảng công việc. Chỉ dùng thành phần của @88os/core và các biến --os-*. Kiểm tra bằng bàn phím và ở bề rộng 320px trước khi báo xong.
```

```text Đổi giao diện một trang
Đọc https://branding.88os.ai/DESIGN.md, rồi đổi trang này sang thương hiệu 88OS. Giữ nguyên nội dung và hành vi. Báo lại những gì không làm được bằng thành phần của @88os/core.
```

```text Tin nhắn Telegram
Đọc phần Voice & Content Strategy trong https://branding.88os.ai/DESIGN.md, rồi viết hàm tạo tin nhắn bot khi một công việc đổi trạng thái: emoji, nhãn, mã công việc và một hành động chính. Escape HTML cho mọi giá trị động.
```

## Kiểm tra kết quả

Yêu cầu agent đưa kết quả của `npx @88os/cli check`, rồi tự xem trang. Lệnh này không biết màn hình có dễ hiểu không, dữ liệu có thật không, hay có dùng được bằng bàn phím không.
