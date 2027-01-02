# Lộ trình 88OS

Cập nhật: 2027-01-02.

## Bản sắc primitive, đợt 4

Ba style (Signal, Orbit, Precision) và bốn component làm mẫu trước khi lan ra phần còn lại. Mockup đã duyệt 2027-01-02. Đang nằm ở branch `feat/revamp`.

| Bước | Nội dung | Trạng thái |
|---|---|---|
| 1 | Token của ba style, dấu trạng thái, nhấn nút, nhịp nhanh hơn, bảng Theme với 7 màu nhấn và màu tự chọn | ✅ Xong |
| 2 | Button, ButtonGroup, Input, Select, Dialog | ✅ Xong, chờ chủ dự án duyệt bằng mắt |
| 3 | Các component còn lại | Chưa làm |
| 4 | Trang Playground | Chưa làm |
| 5 | Library và trang chi tiết | Chưa làm |
| 6 | Tài liệu và rà soát | Chưa làm |

## Primitive, Docs và Library, đợt 3

Làm theo mockup đã duyệt 2027-01-02. Màu giữ nguyên. Bước 1 đến 3 lên site thật 2027-01-02.

| Bước | Nội dung | Trạng thái |
|---|---|---|
| 1 | Ô nhập không viền lúc nghỉ, chuyển động co giãn, cỡ `sm` `md` `lg`, 8 primitive mới, 9 mục chuyển sang Component | ✅ Xong |
| 2 | Docs: 8 nhóm gập được, đường dẫn, mục lục, Trước và Sau, menu trên điện thoại, 6 trang mới, trang component dùng chung với Library | ✅ Xong |
| 3 | Library: tìm theo độ khớp, lọc và sắp xếp nằm trong địa chỉ, lưới và danh sách, thẻ tự diễn và dùng được ngay, xem nhanh | ✅ Xong |
| 4 | Rà soát: hai giao diện, ba ngôn ngữ, điện thoại | Để sau, theo chủ dự án |

Blocks để đợt sau.

## Diện mạo mới, đợt 2

Làm lại phần nhìn trên khung của đợt 1: mặc định đen trắng, một màu nhấn do người dùng chọn, chuyển động cho component, Home ngắn chỉ nói về UI. Mockup Home đã duyệt. Lên site thật 2027-01-01; `main` trước đó giữ ở branch `pre-ver`.

| Bước | Nội dung | Trạng thái |
|---|---|---|
| 1 | Token: màu, bo góc, cỡ chữ, bóng, thời gian chuyển động, màu nhấn | ✅ Xong |
| 2 | Giao diện và chuyển động cho 52 component | ✅ Xong |
| 3 | Hạt chuyển động: 12 hình, 4 trạng thái | ✅ Xong |
| 4 | Khung site, nút Theme, Home | ✅ Xong |
| 5 | Library và trang chi tiết: 8 chủ đề, cột bên chung với Docs, ô xem trước lớn | ✅ Xong |
| 6 | Docs, 11 mục để copy, lời văn ba ngôn ngữ, README | ✅ Xong |
| 7 | Rà soát và bàn giao | Chủ dự án tự xem trên site thật |

## Nền tảng 88OS, đợt 1

Site thành ba phần: Home, Library, Docs, trên một nền tảng thiết kế thay được. Lên site thật cùng đợt 2.

| Bước | Nội dung | Trạng thái |
|---|---|---|
| 0 | CI cho pull request vào `main` | Đã viết, chưa chạy lần nào: cần một pull request |
| 1 | Token có nghĩa, theme tối và sáng, theme thử nghiệm trong test | ✅ Xong |
| 2 | Library: bảy loại mục, trang riêng, xem trước, bảng chỉnh, tìm kiếm Ctrl K, bộ lọc | ✅ Xong |
| 3 | Khung site, Home, xóa Glass UI | ✅ Xong |
| 4 | Docs: 30 trang, 3 ngôn ngữ, `DESIGN.md`, `llms.txt` | ✅ Xong |
| 5 | 5 primitive và 6 component cho agent, đều là `experimental` | ✅ Xong |
| 6 | Rà soát chất lượng | ✅ Xong |

Library có 60 thành phần trong `@88os/core` (52 trước đợt 3) và 11 mục để copy.

### Chờ chủ dự án

- [ ] Chốt nền tảng thiết kế khi xem site thật ở cuối đợt 2. Tới lúc đó giá trị trong `packages/tokens/` vẫn ghi là tạm
- [ ] Danh sách dự án thật cho phần Projects trên Home
- [ ] Publish npm. Docs mô tả bản sau `0.3.2`
- [x] Merge đợt 3 vào `main`
- [ ] Đưa 11 mục mới từ `experimental` lên `stable`

### Đợt sau

- Block và template trọn ứng dụng, các component cho agent còn lại trong brief
- CLI: `check` với đường dẫn sai vẫn báo thành công, `add` nhận cờ lạ làm tên folder

# Lộ trình làm lại bằng React và StyleX (đã xong 2026-12-25)

Phần dưới là lịch sử. **Xong hết** nghĩa là bước 5 đạt: site mới chạy thật trên `branding.88os.ai`, trang mẫu và CLI đã có, còn `kit/`, `registry/`, `site/` cũ đã xóa.

## Tổng quan

| Bước | Nội dung | Xong khi | Trạng thái |
|---|---|---|---|
| 0 | Thử nghiệm Button + Dialog đi hết đường: build, đóng gói, cài vào app Next trắng, đổi theme | Chạy đúng | ✅ Xong |
| 1 | Workspace pnpm, token, theme, khuôn component và test chặn | Kiểm tra xanh, site cũ build như cũ | ✅ Xong |
| 2 | Khoảng 40 component, chia đợt | Đủ so với kit cũ, qua axe và bàn phím | ✅ Xong: 38/38 |
| 3 | Site tài liệu mới, 3 ngôn ngữ, thay site cũ | Site mới chạy thật | ✅ Xong, chạy thật từ 2026-12-25 |
| 4 | Trang mẫu viết lại bằng React, CLI | Agent dựng được màn hình chỉ từ CLI và tài liệu | ✅ Xong, nghiệm thu 2026-12-25 |
| 5 | Xóa `kit/` cũ | Bước 4 không còn cần nó | ✅ Xong, đã lên site thật 2026-12-25 |

Mỗi bước một plan riêng. Riêng bước 2, mỗi đợt một plan.

## Bước 2: component

### Đã xong (38)

- [x] `Button`, `Dialog`, `StatusBadge`
- [x] Form: `Field`, `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Fieldset`
- [x] Card và trạng thái: `Card`, `ButtonLink`, `EmptyState`, `Skeleton`, `PriorityTag`, `KpiTile`, `TaskCard`
- [x] Agent: `AgentStatus`, `AgentCard`, `Tag`, `TaskProgress`, `CloudComputerCard`, `ArtifactRow`, `ApprovalCard`
- [x] Điều hướng: `TopBar`, `AppDock`, `Tabs`
- [x] Lớp phủ: `Toaster`, `CommandPalette`
- [x] Dữ liệu: `Table`, `DenseList`, `KanbanBoard`, `LineChart`
- [x] Thương hiệu: `Logo`, `Pattern`, `SectionTitle`
- [x] Fabric: `AgentNode`, `Workflow`
- [x] Motion: `ParticleCanvas`, `Reveal`

### Đợt A: agent (7)

- [x] `AgentStatus` (trạng thái agent, kit cũ dùng ở nhiều chỗ)
- [x] `AgentCard`
- [x] `TaskProgress` (cả trường hợp chạy lỗi)
- [x] `ApprovalCard` (chờ duyệt, đã duyệt, từ chối, hết hạn)
- [x] `CloudComputerCard`
- [x] `ArtifactRow`
- [x] `Tag`
- [x] Kiểm tra axe trên mọi trang thử (tiêu chí của bước 2)

### Đợt B: điều hướng và overlay (5)

- [x] `TopBar`
- [x] `Tabs`
- [x] `AppDock`
- [x] `Toast`
- [x] `CommandPalette`

### Đợt C: dữ liệu (4)

- [x] `Table`
- [x] Danh sách dày (dense list)
- [x] Bảng kanban
- [x] Biểu đồ đường

### Đợt D: motion và thương hiệu (5)

- [x] Logo (đủ 4 biến thể)
- [x] Họa tiết nền (6 mẫu, kèm tiêu đề mục có họa tiết)
- [x] Particle canvas
- [x] Hiện dần khi cuộn (reveal)
- [x] Agent node và workflow

### Chưa xếp vào đợt nào

- Trợ giúp bố cục (`os-grid`, `os-row`, `os-stack` của kit cũ): quyết định làm component hay không trong plan bước 4.

## Bước 3: site tài liệu mới

Plan: `plans/261225-0033-docs-site/plan.md`. Site viết style bằng StyleX.

- [x] `apps/docs`, sinh trang component từ các file `*.doc.ts`, ô xem trước dịch vi/zh (phase 2)
- [x] Tiếng Anh, Việt, Trung cho toàn site
- [x] Trang chủ, component, tài liệu (trang mẫu để bước 4), sitemap, robots, ảnh chia sẻ (phase 4)
- [x] Trang tài liệu 3 ngôn ngữ, `DESIGN.md` và `llms.txt` sinh từ cùng nguồn (phase 3)
- [x] Khung `apps/docs` với StyleX và 3 ngôn ngữ (phase 1)
- [x] Docker build và deploy chạy được với workspace pnpm
- [x] Chuyển `branding.88os.ai` sang site mới, xóa `site/`, `registry/`, `r/` (chưa có người dùng nên không giữ bản cũ)

## Bước 4: trang mẫu và CLI

Plan: `plans/261225-1052-templates-and-cli/plan.md`. Đã chốt: làm cả 10 trang mẫu, CLI và MCP, publish npm công khai 0.x (Apache-2.0). Đã phát hành `0.2.0` (thêm trạng thái `queued`, `cancelled` và trang mẫu `run-history`), bản vá `0.2.1` (`check .` báo thiếu import CSS, ví dụ tiền viết `< US$0.01`) và `0.3.0` (`PageHeader`, `Table pinFirst`, `add --print`, cảnh báo spacing và cỡ chữ, quy tắc ngày và danh sách trống), bản vá `0.3.1` (bảng rộng không có dòng nào giữ chữ trong màn hình, sửa câu "Không nên" của `PageHeader`, quy tắc font Mono) và `0.3.2` (`run-history` đọc kết quả lọc cho trình đọc màn hình, ô trống của bảng không còn chạm viền).

Còn thiếu sau lượt nghiệm thu thứ ba (CLI 0.3.0, chưa sửa): không đặt được độ rộng cột; chưa có favicon và hướng dẫn hiển thị người. Danh sách đủ: `plans/261225-2116-remaining-gaps/phase-04-release-and-acceptance.md`.

- [x] Viết lại 10 trang mẫu bằng React, xem được trên site
- [x] CLI: tra component, chuẩn bị dự án cho agent, kiểm tra brand
- [x] Viết lại luật kiểm tra brand (bản cũ dựa trên class `os-*`)
- [x] MCP server, cùng dữ liệu với CLI
- [x] Publish `@88os/core` và `@88os/cli` 0.1.0 lên npm

## Bước 5: dọn bản cũ

- [x] Xóa `kit/`, test và script sinh file của nó; `package.json` gốc kiểm tra các package mới

## Phát hành npm

Đã chốt: công khai, bản 0.x, làm ở phase cuối của bước 4. Publish khó thu hồi, nên cần bạn duyệt riêng.

- [x] Tài khoản npm `88os` sở hữu scope `@88os`, không cần tổ chức
- [x] Thêm file `LICENSE` (Apache-2.0)
- [x] Bỏ `private`, đặt version, quản lý thay đổi bằng changesets

## Bao giờ xong

| Phần | Ước tính thời gian làm việc |
|---|---|
| Bước 2 | Đã xong |
| Bước 3 | Đã xong |
| Bước 4, 5 | Đã xong |

## Kiểm tra bằng tay, chưa ai làm

- [ ] Safari, Firefox, điện thoại thật, screen reader thật
- [ ] Người bản xứ đọc bản tiếng Trung
