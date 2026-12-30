<!-- en: c9cb9c95 -->
Dòng lệnh có một máy chủ cho [Model Context Protocol](https://modelcontextprotocol.io). Nhờ đó agent tra cứu thành phần trong lúc làm, thay vì đoán.

## Thêm máy chủ

Phần lớn công cụ nhận đoạn này trong cài đặt MCP:

```json
{
  "mcpServers": {
    "88os": { "command": "npx", "args": ["-y", "@88os/cli", "mcp"] }
  }
}
```

Cài đặt nằm ở đâu thì tùy công cụ. Claude Code đọc `.mcp.json` ở gốc dự án, hoặc nhận qua một lệnh:

```sh
claude mcp add 88os --scope project -- npx -y @88os/cli mcp
```

Máy chủ chạy qua stdio, và cần Node 22.18 trở lên. Trong dự án đã cài `@88os/cli`, `npx` khởi động đúng phiên bản đó.

## Công cụ

| Công cụ | Nhận | Trả về |
|---|---|---|
| `list` | không gì cả | Các thành phần, màn hình và mục của văn bản thiết kế |
| `get_docs` | `name` | Một trong số đó, ở dạng Markdown |
| `get_template` | `name` | Hai file của một màn hình |
| `check_source` | `filename`, `content` | Lỗi thương hiệu trong nội dung của một file |

Máy chủ cũng dặn agent dùng chúng theo thứ tự nào: liệt kê, đọc phần tổng quan và các luật, đọc từng thành phần, và kiểm tra mọi file trước khi báo xong.

## Nó chạm tới được gì

Cả bốn công cụ chỉ đọc những gì đi kèm gói. Không công cụ nào đọc hay ghi file trên máy bạn: `check_source` nhận nội dung từ agent. Máy chủ không gửi gì đi đâu. Chỉ `npx` dùng mạng, để tải gói.
