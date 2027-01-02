# 88OS

## Tổng quan <!-- en: 9ffc2757 -->

88OS là hệ điều hành cho công việc do người và AI agent cùng làm. Phong cách gọn, chính xác và điềm tĩnh: đen và trắng, các ô xám, nút bo tròn, nhiều khoảng trống, và một trường chấm làm tín hiệu thương hiệu.

Các bước cho mỗi việc làm giao diện:

1. Đọc DESIGN.md.
2. Tìm thành phần làm được việc đó ở mục Component reference, và bắt đầu từ ví dụ của nó.
3. Chỉ dùng thành phần của `@88os/core` và các biến `--os-*`. Không bao giờ tự đặt ra màu, góc bo, phông chữ hay hiệu ứng mới. Thiếu gì thì hỏi.
4. Trước khi báo xong, kiểm tra trang chỉ bằng bàn phím và ở bề rộng 320px.

`@88os/core` là thư viện cho React 19, cài bằng `npm install @88os/core`. Ứng dụng nạp style của gói một lần và nạp hai phông chữ; đây là layout gốc của Next.js:

```tsx
import '@88os/core/base.css' // optional: the background, text and focus of the page
import '@88os/core/styles.css'
import { IBM_Plex_Mono, Inter } from 'next/font/google'

const sans = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-inter' })
const mono = IBM_Plex_Mono({ subsets: ['latin', 'vietnamese'], weight: '400', variable: '--font-plex-mono' })
// <html lang="en" className={`${sans.variable} ${mono.variable}`}>
```

Không dùng Next.js thì nạp Inter và IBM Plex Mono bằng liên kết Google Fonts. Theme là một file CSS đặt các biến `--os-*` trên `:root`.

## Màu sắc <!-- en: 1a1b0548 -->

Phần này là tạm thời: phong cách chưa chốt. Hãy dùng các biến `--os-*`, để khi nền tảng thị giác đổi bạn không phải sửa code.

- 90–95% mỗi màn hình là đen, trắng và xám. Trạng thái công việc, trạng thái agent và mức ưu tiên có màu riêng, và mỗi dự án được chọn một màu nhấn. Theme mặc định là tối; đặt `data-theme="light"` trên `<html>`, hoặc trên một phần của trang, để dùng theme sáng.
- `bg` là nền trang. `tile` là khối lặng nằm trên nền đó, như cột kanban hoặc đoạn code. `surface` nằm trên cùng: thẻ, thẻ công việc, popover. `surface-raised` là nền của nút phụ, chip hoặc dòng được làm nổi. `selected` là miếng trượt nằm sau tab đang chọn.
- `text` là chữ chính và `muted` là chữ phụ.
- `accent` là màu duy nhất của dự án: nút chính, thứ đang được chọn hoặc đang chạy, tiêu điểm bàn phím, đường của biểu đồ, các hạt. `on-accent` là màu chữ nằm trên nó. Khi theme chưa đặt, nó là màu của chữ. Không bao giờ dùng nó cho trạng thái, và không thêm màu thứ hai.
- `border` chia các dòng và các vùng. `border-strong` là vạch của đoạn trích và màu chữ của thứ đang khóa.
- Ô nhập là một mảng `field` không viền, ô đánh dấu là một mảng `mark`. Đường bao chỉ hiện khi có tiêu điểm bàn phím, màu `ring`, hoặc khi người dùng yêu cầu tăng tương phản. Vì vậy ô nhập luôn có nhãn nhìn thấy được.
- Độ tương phản tối thiểu là 4.5:1 cho chữ và 3:1 cho chấm và vòng tiêu điểm.
- Trạng thái luôn gồm một chấm màu và một nhãn chữ, không bao giờ chỉ có màu. Nhãn dùng `text` hoặc `muted`; màu trạng thái không phải màu chữ.

| Trạng thái | Token | `status` | Ý nghĩa |
|---|---|---|---|
| Chờ xếp lịch | `status-backlog` | `backlog` | Chưa lên lịch |
| Cần làm | `status-todo` | `todo` | Sẵn sàng để bắt đầu |
| Đang làm | `status-progress` | `progress` | Đang được thực hiện |
| Đang duyệt | `status-review` | `review` | Đang chờ duyệt |
| Hoàn thành | `status-done` | `done` | Đã được duyệt |
| Bị chặn | `status-blocked` | `blocked` | Không thể làm tiếp |

| Mức ưu tiên | Token | `priority` | Ý nghĩa |
|---|---|---|---|
| P0 Nghiêm trọng | `priority-p0` | `p0` | Xử lý ngay |
| P1 Cao | `priority-p1` | `p1` | Làm trước |
| P2 Bình thường | `priority-p2` | `p2` | Theo thứ tự thường |
| P3 Thấp | `priority-p3` | `p3` | Có thể chờ |

- Mức ưu tiên không phải là trạng thái: P0 nói về mức ảnh hưởng, “Bị chặn” nghĩa là không thể làm tiếp, “Quá hạn” nghĩa là đã qua ngày hết hạn. “Quá hạn” là một tín hiệu chữ riêng, đặt cạnh ngày.
- Tô màu cho nhãn ưu tiên, một đường viền mảnh hoặc một biểu tượng. Không bao giờ tô đỏ cả thẻ.
- `danger` là màu của chữ báo lỗi và của hành động nguy hiểm như xóa hoặc hủy dữ liệu. Nó giống `priority-p0` cho tới khi một theme đổi nó. Mức thay đổi của KPI không có màu, dù tăng hay giảm.
- Đường của biểu đồ dùng `accent`. Khi có nhiều chuỗi dữ liệu, phân biệt bằng nhãn, kiểu nét hoặc độ đậm nhạt, không thêm màu.

Trạng thái agent là việc một agent hoặc một lượt chạy của nó đang làm. Nó không phải trạng thái công việc, và chỉ có chín trạng thái dưới đây. Viết `<AgentStatus state="running" />`, hoặc truyền `state` cho một `AgentNode` trong sơ đồ. Chấm dùng token trạng thái; chỉ “Đang chạy” có nhịp đập.

| Trạng thái agent | `state` | Chấm | Ý nghĩa |
|---|---|---|---|
| Rảnh | `idle` | `backlog` | Không có việc gì |
| Đang xếp hàng | `queued` | `todo` | Một lượt chạy chưa bắt đầu |
| Đang chạy | `running` | `progress` | Đang làm việc |
| Đang chờ | `waiting` | `todo` | Chờ thông tin đầu vào, một công cụ hoặc một agent khác |
| Cần duyệt | `approval` | `review` | Xin phép một người trước khi làm |
| Xong | `done` | `done` | Lượt chạy đã kết thúc; chưa ai duyệt kết quả |
| Lỗi | `failed` | `blocked` | Lượt chạy dừng vì lỗi |
| Đã hủy | `cancelled` | `backlog` | Một người hoặc một quy tắc đã dừng lượt chạy trước khi nó xong; không phải lỗi |
| Ngoại tuyến | `offline` | `backlog` | Không liên lạc được |

- Một lượt chạy hiện “Đang xếp hàng”, “Đang chạy”, “Đang chờ”, “Cần duyệt”, “Xong”, “Lỗi” hoặc “Đã hủy”; “Rảnh” và “Ngoại tuyến” chỉ dành cho agent, không bao giờ cho lượt chạy. Lượt chạy đã kết thúc là “Xong”, không bao giờ là “Hoàn thành”: công việc của nó chuyển sang “Đang duyệt”, và chỉ quản trị viên mới đặt “Hoàn thành”.

## Kiểu chữ <!-- en: 0477d79b -->

Phần này là tạm thời: phong cách chưa chốt. Hãy dùng các biến `--os-*`, để khi nền tảng thị giác đổi bạn không phải sửa code.

- Inter dành cho mọi chữ, kể cả tiêu đề, độ đậm 400–600. Tiêu đề dùng 500. IBM Plex Mono dành cho chữ kỹ thuật: mã công việc và các loại mã, dòng nhãn nhỏ viết hoa phía trên một khối, và thông tin phụ cỡ nhỏ như giờ của một tin nhắn chat hay số đếm cạnh tiêu đề cột. Ngày, giờ và số tiền trong bảng hoặc trong câu dùng Inter.
- H1 dùng `size-h1` và H2 dùng `size-h2`, cả hai thu hẹp khoảng cách chữ bằng `tracking-h1`. `size-display` dành cho tiêu đề lớn duy nhất của trang giới thiệu. Cả ba tự nhỏ lại trên điện thoại. Trong màn hình sản phẩm, tên trang là `<h1>` nhưng có cỡ của H2: `font-size: var(--os-size-h2)`. Chữ nội dung là 14–16px, giãn dòng 1.5.
- Số dùng Inter với `font-variant-numeric: tabular-nums`, trừ phần chữ mono ở trên.
- Cả hai phông chữ phải nạp bộ ký tự tiếng Việt. Không dùng nét mảnh trong bảng.

## Bố cục <!-- en: a1d93230 -->

Phần này là tạm thời: phong cách chưa chốt. Hãy dùng các biến `--os-*`, để khi nền tảng thị giác đổi bạn không phải sửa code.

- Khoảng cách theo lưới 8px, và 4px cho khe hẹp. Dùng các token `--os-space-*`.
- Vùng chạm tối thiểu 44px trên màn hình cảm ứng. Khi dùng chuột, phần tử điều khiển cao 36px.
- Bố cục chạy tốt từ bề rộng 360px và trang không bị cuộn ngang. Bảng rộng và bảng kanban cuộn trong khung riêng của chúng.
- Ở bảng rộng, đặt cột gọi tên dòng lên đầu và truyền `pinFirst` cho `Table`, để cột đó đứng yên khi phần còn lại cuộn.
- Mỗi trang mở đầu bằng `<PageHeader>`: `h1` của trang, một ghi chú nhỏ hoặc các hành động, và các bộ lọc của trang.
- Số cột của trang: 4 trên điện thoại, 8 từ 640px, 12 từ 1024px, 16 từ 1920px.
- Mỗi vùng màn hình có một nút chính.
- KPI phải đọc được khi không có màu. Hiện số trước, rồi tới mức thay đổi.

Một trang là một cột nằm giữa. Các trang mẫu dùng những giá trị này:

```css
.page {
  box-sizing: border-box;
  width: min(100%, 1184px); /* dashboards, boards and lists; 992px for forms, 800px for a chat */
  margin: 0 auto;
  padding: var(--os-space-8);
}

@media (max-width: 640px) {
  .page { padding: var(--os-space-6) var(--os-space-4); }
}
```

## Lớp và chiều sâu <!-- en: f1b22c8c -->

Phần này là tạm thời: phong cách chưa chốt. Hãy dùng các biến `--os-*`, để khi nền tảng thị giác đổi bạn không phải sửa code.

- Chiều sâu đến từ màu nền: `tile` nằm trong trang, `surface` nằm trên nó.
- Có hai loại bóng: `shadow-card` quanh thẻ, `shadow-overlay` quanh thứ mở ra trên trang. Mỗi bóng vẽ luôn một mép mảnh, nên phần đó không cần viền. Không bao giờ tự viết bóng.
- Không chuyển màu, không phát sáng, không làm mờ kiểu kính.
- Chế độ màu bắt buộc của hệ điều hành bỏ màu nền và bóng. Đặt `border: var(--os-stroke) solid transparent` cho khối của riêng bạn: bình thường không thấy, và lúc đó nó hiện ra.

## Hình dạng <!-- en: d1cd8f00 -->

Phần này là tạm thời: phong cách chưa chốt. Hãy dùng các biến `--os-*`, để khi nền tảng thị giác đổi bạn không phải sửa code.

- Nút, huy hiệu, tag và tab bo tròn hai đầu: `radius-full`. Thẻ, ô và popup dùng `radius`. Ô nhập và các phần nhỏ trong thẻ dùng `radius-sm`. Hộp thoại dùng `radius-lg`.
- Đường viền dày 1px.

Vai trò agent là một hình đa giác trên thẻ agent, luôn đi cùng tên vai trò bằng chữ. Số cạnh không bao giờ đổi theo trạng thái.

| Vai trò agent | `agentRole` | Số cạnh | Ý nghĩa |
|---|---|---|---|
| Đơn lẻ | `atomic` | 3 | Làm một thao tác |
| Công việc | `task` | 4 | Làm xong một công việc |
| Chuyên môn | `specialist` | 5 | Làm trong một lĩnh vực |
| Quy trình | `workflow` | 6 | Chạy một chuỗi bước cố định |
| Điều phối | `orchestrator` | 8 | Giao việc cho các agent khác |

## Biểu tượng <!-- en: 1d10a68e -->

Phần này là tạm thời: phong cách chưa chốt. Hãy dùng các biến `--os-*`, để khi nền tảng thị giác đổi bạn không phải sửa code.

- Biểu tượng là Lucide, nét 1.5–2px, lấy từ `lucide-react`. Không dùng emoji làm biểu tượng, trừ trong tin nhắn Telegram.

Biểu tượng: mỗi nghĩa một tên. Đây là tên trong `lucide-react`. Nghĩa nào không có ở đây thì chọn một biểu tượng Lucide bất kỳ. Chỉ dùng biểu tượng Radix khi Lucide không có.

| Nghĩa | Biểu tượng |
|---|---|
| Tạo, thêm | `Plus` |
| Sửa, viết | `Pen` |
| Chạy, bắt đầu | `Play` |
| Tìm kiếm | `Search` |
| Đóng, bỏ qua | `X` |
| Tiếp tục, đi tới | `ArrowRight` |
| Bước đã xong, mục được chọn | `Check` |
| Bước đang làm | `CircleDashed` |
| Thành công, đã duyệt | `CircleCheck` |
| Bị từ chối | `CircleX` |
| Cảnh báo, lỗi, thất bại | `TriangleAlert` |
| Cần quyền, bị khóa | `Lock` |
| Điểm kích hoạt, tự động hóa | `Zap` |
| Thông báo | `Bell` |
| Thời gian, hết hạn | `Clock` |
| File, kết quả agent làm ra | `FileText` |
| Máy tính đám mây | `Cloud` |
| Hộp thư, chưa có gì ở đây | `Inbox` |
| Trang chủ | `House` |
| Công việc | `ListChecks` |
| Nhóm, thành viên | `Users` |

## Logo và họa tiết <!-- en: 0e0f758c -->

Phần này là tạm thời: phong cách chưa chốt. Hãy dùng các biến `--os-*`, để khi nền tảng thị giác đổi bạn không phải sửa code.

- Ảnh chụp có màu trung tính, sạch và ít bão hòa.

Logo:

- Dùng `<Logo />`. `font-size` đặt kích thước, còn `color` đặt màu của cầu chấm và chữ.
- Khoảng trống quanh logo ít nhất bằng chiều cao của chữ số “8”.
- Giữ nguyên tỉ lệ và độ tương phản cao: sáng trên nền tối, hoặc tối trên nền sáng.
- Không bẻ cong chữ, không chuyển màu, không phát sáng, không viền màu. Không vẽ lại logo và không ghép một bản thay thế từ phông chữ hay chấm khác.

Họa tiết pixel là hình tĩnh cho ảnh bìa, slide hoặc phần ngăn giữa các mục. Mỗi họa tiết có một ý nghĩa, nên hãy chọn theo điều trang muốn nói, không theo vẻ ngoài:

| Họa tiết | `name` | Tượng trưng cho | Dùng cho |
|---|---|---|---|
| Ma trận | `matrix` | Cấu trúc | Dữ liệu và hệ thống có trật tự |
| Trường lực | `field` | Trí tuệ | AI, tri thức, tín hiệu |
| Chấm rải | `dither` | Tính toán | Xử lý và tự động hóa |
| Quỹ đạo | `orbital` | Điều phối | Một agent chỉ huy các agent khác |
| Tỏa tròn | `radial` | Phân phối | Một nguồn đi ra nhiều kênh |
| Cụm | `cluster` | Cộng tác | Người và agent làm việc như một nhóm |

- Dùng `<Pattern name="matrix" />`. `width` đặt kích thước (320px khi bạn không đặt), còn `color` đặt màu: trắng, hoặc đen trên nền sáng.
- Hiệu ứng hạt hoặc họa tiết, không bao giờ có cả hai trên một màn hình. Phần mở đầu, trạng thái đang tải và trạng thái trống có thể dùng hiệu ứng hạt, không dùng họa tiết. Ảnh bìa, slide và phần ngăn giữa các mục dùng cái nào cũng được.
- Mỗi màn hình có tối đa một họa tiết, đặt cạnh chữ và không bao giờ nằm sau chữ. Họa tiết không chuyển động, và không phải là logo, biểu tượng hay trạng thái.

## Chuyển động và tương tác nhỏ <!-- en: 30ac5f01 -->

Phần này là tạm thời: phong cách chưa chốt. Hãy dùng các biến `--os-*`, để khi nền tảng thị giác đổi bạn không phải sửa code.

- Trong giao diện sản phẩm, chuyển động giải thích một thay đổi trạng thái, không bao giờ để trang trí. Dùng CSS transition với `--os-duration-*` và một đường cong của token. Ghi rõ tên thuộc tính; không bao giờ dùng `transition: all`.
- `fast` cho rê chuột, nhấn và mọi thứ đóng lại. `base` cho thứ mở ra: menu và popover. `slow` cho thanh đang dài ra và phần đang hiện vào. `morph` cho hình này biến thành hình khác: popup, hộp thoại, thông báo nhanh, công tắc, miếng trượt chạy sang chỗ khác.
- `ease-open` cho thứ mở ra, `ease-morph` cho miếng trượt và công tắc, `ease-out` cho thứ khác di chuyển, `ease-bounce` cho dấu nhỏ vừa xuất hiện, như dấu tích, và `ease` cho lúc đổi màu.
- Mở chậm hơn đóng. Popup bắt đầu từ đúng chỗ và cỡ của nút đã mở nó. Khi một hình di chuyển, mép trước chạy nhanh và mép sau chạy chậm. Thứ đang được chọn không bao giờ trông giống thứ đang được rê chuột.
- Mọi chuyển động phải tôn trọng `prefers-reduced-motion`: kết quả hiện ra ngay, và mọi chức năng vẫn chạy. `fast`, `base`, `slow` và `morph` tự về 0ms; vòng lặp và chuyển động viết bằng script phải tự xử lý.
- Hiệu ứng hạt là tín hiệu của hệ thống. Phần mở đầu, trạng thái đang tải hoặc trạng thái trống có thể dùng, mỗi màn hình một canvas; một trang dài có thể có nhiều hơn, nếu không bao giờ thấy hai cái cùng lúc. Trạng thái trống không bắt buộc có hiệu ứng hạt hay biểu tượng. Không bao giờ đặt sau dữ liệu dày đặc, và không bao giờ thay cho ảnh sản phẩm hay dữ liệu thật.
- Hạt chạy suốt thời gian chúng ở trên màn hình, nên hãy có một nút đặt `paused`. Khi người dùng giảm chuyển động, chúng chỉ là một khung hình tĩnh.
- Trong sơ đồ `Workflow`, các chấm chạy dọc đường nối tới agent có trạng thái đang chạy. Chỉ hiện trạng thái mà agent thật sự đang ở.
- Trang tiếp thị có thể cho các khối hiện dần khi cuộn bằng `<Reveal>`, và có thể gắn một hiệu ứng vào thao tác cuộn khi trang vẫn nói đủ mọi điều mà không cần nó. Màn hình sản phẩm không có hiệu ứng cuộn.

Dùng `<ParticleCanvas shape="sphere" />`; đổi `shape` thì hình biến dần sang dạng mới. Khi có hình, `state` cho thấy trợ lý giọng nói đang làm gì: `idle`, `listening`, `thinking` hoặc `speaking`. Hãy viết cả điều đó bằng chữ bên cạnh canvas.

| `shape` | Dùng cho |
|---|---|
| `sphere` | Phần mở đầu, trợ lý giọng nói, và lúc chờ agent |
| `ring`, `wave`, `galaxy`, `helix`, `cube` | Phần mở đầu hoặc ảnh bìa. Chúng không có nghĩa riêng: chọn theo vẻ ngoài |
| `matrix`, `field`, `dither`, `orbital`, `radial`, `cluster` | Nghĩa của họa tiết cùng tên |
| Một hàm | Hình do bạn tự vẽ |

Khi không có `shape`, `mode` chọn một trong năm kiểu chuyển động trầm hơn từ trước: `wave` cho phần mở đầu, `attract` cho lúc tiếp nhận, `disperse` cho tăng trưởng, `orbit` cho xử lý, `sphere` cho lúc chờ.

## Giọng văn và chiến lược nội dung <!-- en: e289de1d -->

- Mỗi màn hình và mỗi tin nhắn của bot chỉ dùng một ngôn ngữ: ngôn ngữ mà dự án đang viết. `lang="en"` do bộ khởi tạo như create-next-app ghi sẵn và chữ chép từ ví dụ không tính là nội dung của dự án. Khi dự án chưa có nội dung, hoặc nội dung lẫn nhiều ngôn ngữ, hãy hỏi nên dùng ngôn ngữ nào. Nếu không hỏi được, dùng tiếng Anh khi chưa có nội dung, và dùng ngôn ngữ của phần mô tả và báo lỗi khi nội dung bị lẫn. Với dự án có nhiều bản ngôn ngữ, mỗi bản dùng một ngôn ngữ.
- Gói tự viết sẵn một số chữ tiếng Anh. Khi dự án dùng ngôn ngữ khác, hãy dịch mọi chữ mà người dùng đọc, kể cả các nhãn được nhắc tới trong tài liệu này: trạng thái, trạng thái agent, vai trò agent, mức ưu tiên, nút, “Dữ liệu mẫu”. Chỉ tên riêng và thuật ngữ giữ tiếng Anh: 88OS, “Intelligence in Motion”, Agent, MCP, P0–P3. “Xong” (lượt chạy đã kết thúc) và “Hoàn thành” (công việc đã được duyệt) phải là hai từ khác nhau.
- Truyền chữ đã dịch qua `labels`, một prop `…Label`, `unit`, hoặc làm nội dung bên trong `StatusBadge`, `PriorityTag` và `AgentStatus`. Đặt `lang` trên `<html>`.
- Câu thương hiệu là “Intelligence in Motion”. Không viết khẩu hiệu nào khác.
- Nút bắt đầu bằng động từ và chỉ viết hoa chữ đầu câu: “Tạo công việc”, “Xem chi tiết”.
- Ngắn và cụ thể. Báo lỗi phải nói điều gì đã xảy ra và cần làm gì tiếp: “Chưa lưu được công việc. Hãy kiểm tra kết nối rồi thử lại.”
- Ghi nhãn “Dữ liệu mẫu” cho các con số minh họa. Không bao giờ trình bày số tự nghĩ ra như số thật.
- Định dạng ngày, giờ và tiền bằng `Intl` theo ngôn ngữ của nội dung (`en-GB` cho tiếng Anh); không bao giờ tự ghép các phần.
- Trong tiếng Anh, ngày viết là `22 Dec`, kèm năm khi không phải năm nay. Giờ dùng đồng hồ 24 giờ. Ghi múi giờ khi người đọc có thể ở các múi khác nhau.
- Ngày không kèm giờ, như hạn `2026-12-22`, là một ngày trên lịch: định dạng với `timeZone: 'UTC'`, nếu không người ở phía tây Greenwich sẽ thấy ngày hôm trước.
- Thời điểm đã qua chưa đến 24 giờ có thể ghi tương đối (“5 phút trước”, `Intl.RelativeTimeFormat`). Quá mức đó thì ghi ngày.
- Việc chưa từng xảy ra ghi là “Chưa bao giờ”, như lần đăng nhập gần nhất của một thành viên mới. Việc chưa tới lúc xảy ra thì nói bằng chữ (“Chưa bắt đầu”). “n/a” chỉ dành cho điều chưa biết.
- Tiền luôn đi kèm đơn vị tiền tệ lấy từ dữ liệu: không tự mặc định và không tự quy đổi. Trong bảng, đó là cột số.
- Số tiền lớn hơn không nhưng nhỏ hơn đơn vị nhỏ nhất của loại tiền đó ghi là `< US$0.01` (cách `en-GB` viết), không phải `US$0.00`. Giá trị chưa biết ghi là “n/a”, không bao giờ là 0.

Quy trình công việc: thành viên làm xong → Đang duyệt → quản trị viên duyệt → Hoàn thành. Công việc bị từ chối quay lại “Đang làm” kèm lý do. Thành viên không bao giờ tự đặt “Hoàn thành”.

Tin nhắn của bot Telegram:

- Emoji + nhãn + mã công việc + một hành động chính. Các hành động khác là phụ.
- Trạng thái: ⚫ Chờ xếp lịch, ⚪ Cần làm, 🔵 Đang làm, 🟣 Đang duyệt, 🟢 Hoàn thành, 🔴 Bị chặn. Mức ưu tiên: 🔺 P0, 🔸 P1; P2 và P3 chỉ ghi bằng chữ.
- Gửi với `parse_mode: HTML` và mã hóa (escape) `<`, `>` và `&` trong mọi giá trị động.

```
🔵 <b>In Progress</b> · <code>TASK-031</code>
MCP Sync Server
🔺 P0 Critical · @member · Due today
```

Telegram Mini App: đặt màu các thanh của Telegram thành `bg`, chừa chỗ cho vùng an toàn, và kiểm tra `initData` trên máy chủ. Không bao giờ cấp quyền dựa vào `initDataUnsafe`.

## Thành phần <!-- en: c5720eee -->

- Dùng thành phần của `@88os/core` trước khi tự làm, và không thêm thư viện thành phần khác cho những gì gói đã có. Không bao giờ chép ra rồi sửa một thành phần; theme đổi các biến `--os-*` của nó.
- `<Button variant="primary">` là hành động chính; không có `variant` thì nút là nút phụ.
- Dàn trang bằng CSS của bạn và các token. Gói không có trợ giúp bố cục.
- `Tabs`, `Dialog`, `Popover`, `Menu` và `CommandPalette` đã có sẵn thao tác bàn phím, và thông báo nhanh tự biến mất.
- `Switch` có hiệu lực ngay; `Checkbox` chờ bấm Lưu. `Tooltip` chỉ bổ sung cho những gì đã có trên màn hình: trên màn hình cảm ứng không ai thấy nó.
- Thẻ công việc hiện mã, tên, người làm, mức ưu tiên, hạn và trạng thái. Bảng kanban có một cột cho mỗi trạng thái đang dùng, kể cả “Bị chặn”. Trên bảng kanban, đầu cột đã ghi trạng thái nên thẻ bỏ phần này. Danh sách công việc của riêng một người thì bỏ tên người làm.
- Thẻ duyệt nói điều gì sắp xảy ra, ai yêu cầu, cần quyền gì và khi nào hết hạn. Cả bốn thông tin đều đến từ máy chủ, không bao giờ lấy từ chữ do agent viết trong trình duyệt. Nút “Duyệt” và “Từ chối” gửi kèm số phiên bản đang hiện trên màn hình; máy chủ từ chối phiên bản cũ, yêu cầu đã hết hạn và người không có quyền quyết định.
- Nội dung agent đã chuẩn bị nằm trong thẻ, phía trên các nút, đầy đủ: đoạn chữ sẽ gửi, bảng các giá trị sẽ đổi, hoặc một `ArtifactList` gồm các file. Tải nội dung từ máy chủ theo đúng phiên bản đang hiện. Hiện nó dưới dạng chữ, không bao giờ dưới dạng HTML, và giữ các chỗ xuống dòng (`white-space: pre-wrap`). Nó bổ sung cho bốn thông tin trên và không bao giờ thay thông tin nào. Khi nội dung chưa tải xong thì bỏ `onApprove` và `onReject`.
- Từ chối phải có lý do. Sau khi bấm, cả hai nút bị khóa tới khi máy chủ trả lời; nếu có lỗi thì hiện lỗi và mở khóa hai nút. Trong danh sách, chỉ thẻ đang chọn có nút chính.
- Trong danh sách, lượt chạy lỗi chỉ hiện trạng thái. Trang riêng của lượt chạy nói điều gì đã làm nó dừng, đã xong những gì và còn lại gì, rồi đưa ra nút “Thử lại”. Nút gửi mã của lượt chạy và bị khóa tới khi máy chủ trả lời; nếu có lỗi thì hiện lỗi và mở khóa nút. Máy chủ chỉ chạy lại một lượt đúng một lần, kiểm tra những gì đã xong thật, và chỉ làm phần còn lại.
- Thanh tiến độ và thanh mức dùng chỉ hiện số thật. Khi chưa biết giá trị, truyền `null`: thanh trống sẽ bị đọc là 0.
- Thiết kế đủ mọi trạng thái: mặc định, rê chuột, được focus, bị tắt, đang tải, trống và lỗi. Focus của bàn phím luôn nhìn thấy được.
- Danh sách có bộ lọc còn bốn trạng thái ngoài các dòng. Đang tải: một `Skeleton`. Lỗi: một `EmptyState` có `role="alert"` và nút “Thử lại”. Chưa có gì: một `EmptyState` kèm hành động tạo mục đầu tiên, hoặc, khi màn hình này không tạo được, nói điều gì làm mục xuất hiện và không kèm hành động. Không khớp bộ lọc: nội dung `empty` của `Table` nói rõ điều đó, bộ lọc vẫn nằm trên màn hình và có một hành động để xóa lọc.
- Phần tử bấm được dùng `cursor: pointer`; phần tử bị tắt dùng `not-allowed`.
- Nạp CSS cũ của dự án trong một layer, nếu không nó sẽ đè lên các thành phần: `@import "legacy.css" layer(base)`.

## Khả năng tiếp cận <!-- en: 45ca6fa0 -->

Mục tiêu là WCAG 2.2 AA; danh sách này là những điều cần kiểm tra, không phải lời khẳng định rằng một trang đã đạt chuẩn:

- Mọi thứ dùng được chỉ với bàn phím, theo thứ tự hợp lý, và thanh ghim cố định hay hộp thoại không bao giờ che phần tử đang có focus.
- Mọi phần tử điều khiển đều có tên: một nhãn nhìn thấy được, hoặc `aria-label` trên nút chỉ có biểu tượng. Báo lỗi là chữ nằm cạnh ô của nó, được nối bằng `aria-describedby`.
- Chữ có thể phóng tới 200% và trang có thể phóng tới 400% mà không mất gì. Khi đó khung nhìn rộng 320px, hẹp hơn mức 360px mà bạn thiết kế.
- Thứ gì kéo được thì cũng phải di chuyển được bằng nút hoặc menu.
- Thay đổi không làm chuyển focus phải được trình đọc màn hình đọc lên: `role="status"`, hoặc `role="alert"` cho lỗi.
- Trang đăng nhập cho phép dán và dùng trình quản lý mật khẩu.

## Nên và không nên <!-- en: e97c4ee0 -->

| Nên | Không nên |
|---|---|
| `color: var(--os-muted)` | Mã màu hex, tên màu và bảng màu khác |
| Chấm kèm nhãn cho trạng thái | Chỉ có chấm màu, hoặc tô màu cả thẻ |
| Màu nền, và hai token bóng | Chuyển màu, phát sáng, làm mờ và bóng tự viết |
| Góc bo của các token `radius` | Nút vuông, và góc bo tự đặt |
| Một màu nhấn, qua `--os-accent` | Màu nhấn dùng làm trạng thái, hoặc màu nhấn thứ hai |
| Khoảng trống và một hành động rõ ràng | Nhiều nút chính nằm cạnh nhau |
| Hiệu ứng hạt ở phần mở đầu hoặc trạng thái trống | Hiệu ứng hạt phía sau bảng hoặc bảng kanban |

`theme-color` và các hàm màu của Telegram, như `setHeaderColor`, cần mã màu hex, không nhận `var()`. Trong thẻ meta, viết mã hex của `bg`; trong script, đọc nó bằng `getComputedStyle`.

Nếu thật sự cần một ngoại lệ (màu logo của đối tác), hãy hỏi trước.
