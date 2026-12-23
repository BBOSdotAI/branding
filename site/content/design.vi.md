## Tổng quan <!-- en: 6d30974b -->

88OS là hệ điều hành cho công việc do người và AI agent cùng làm. Phong cách thông minh, chính xác, điềm tĩnh, có hệ thống và dễ mở rộng: đen và trắng, nét mảnh, nhiều khoảng trống, và một trường chấm làm tín hiệu thương hiệu.

Các bước cho mỗi việc làm giao diện:

1. Đọc DESIGN.md.
2. Làm cả trang: bắt đầu từ file gần giống nhất trong `templates/`. Làm một phần: chép HTML của ví dụ gần giống nhất trong `components/`.
3. Chỉ dùng token, class và thành phần trong thư mục này. Không bao giờ tự đặt ra màu, góc bo, phông chữ hay hiệu ứng mới. Thiếu gì thì hỏi.
4. Chạy `node 88os/check-brand.mjs` và sửa hết lỗi trước khi báo xong.

| File | Công dụng |
|---|---|
| `@tokens.css` | Mọi giá trị, dưới dạng biến `--os-*`. Nạp file này đầu tiên. |
| `@88os.css` | Các class `os-*` của thành phần. Nạp sau `tokens.css`. |
| `@shadcn.css` | Gắn shadcn/ui với các token và thêm những class như `bg-os-surface`. Chỉ cho Tailwind v4. |
| `@particle-field.js` | Trường chấm trên `<canvas>`. Là ES module, không cần thư viện nào khác. |
| `@scroll-motion.js` | Các hàm GSAP cho trang tiếp thị. |
| `@logo-mark.svg` | Cầu chấm màu trắng, dùng làm ảnh. `@logo-mark-inverse.svg` có màu đen, cho nền sáng. |
| `patterns/` | Sáu họa tiết pixel, vẽ bằng `os-pattern`. Ý nghĩa của chúng nằm ở mục Hình dạng. |
| `@check-brand.mjs` | Tìm lỗi thương hiệu. Chạy trên cả dự án. |
| `@agents-snippet.md` | Dán vào `AGENTS.md` hoặc `CLAUDE.md` của dự án. |

Thư mục này là một bản sao có tên `88os/`, đặt ở thư mục gốc của dự án (với trang tĩnh thì đặt trong thư mục được máy chủ phục vụ). Không sửa file trong đó; hãy sửa brand kit rồi chép lại.

Trong dự án có shadcn/ui, một lệnh sẽ cài thư mục này cùng các thành phần React và sửa file CSS chính. Dự án cần có `components.json`: nếu chưa có, chạy `npx shadcn@4.24.1 init` trước. Sau đó chạy một trong hai lệnh:

```
npx shadcn@4.24.1 add https://branding.88os.ai/r/88os.json --yes --overwrite       # main CSS file in app/ or src/
npx shadcn@4.24.1 add https://branding.88os.ai/r/88os-src.json --yes --overwrite   # main CSS file in src/app/
```

Giữ cả hai cờ: thiếu chúng, lệnh có thể không thay đổi gì mà vẫn báo thành công. Lệnh chỉ ghi đè file của kit và các dòng về phông chữ, góc bo trong CSS. Nếu `components.json` có đặt `prefix` cho Tailwind, hãy để trống khi chạy lệnh này rồi khôi phục lại, nếu không CLI sẽ đổi tên các class `os-*` trong thành phần. Để cập nhật, commit dự án, xóa `88os/` và `components/88os/`, rồi chạy lại đúng lệnh đó. `node 88os/check-brand.mjs` in ra phiên bản đang cài.

Cài cho HTML thuần, đặt trong `<head>`, trước CSS riêng của trang:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono&family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap">
<link rel="stylesheet" href="88os/tokens.css">
<link rel="stylesheet" href="88os/88os.css">
```

Cài cho Next.js có shadcn/ui và Tailwind v4. Lệnh cài đã ghi sẵn đoạn CSS này. Hãy kiểm tra xem đã có chưa; nếu thiếu, chạy lại lệnh với cả hai cờ. Chỉ tự thêm khi bạn chép thư mục bằng tay:

```css
/* globals.css, after the existing @import lines; use ../../88os/ when it is in src/app */
@import "../88os/tokens.css";
@import "../88os/88os.css";
@import "../88os/shadcn.css";

/* in its existing "@theme inline" block: replace the lines with these names */
--font-sans: var(--os-font-sans);
--font-mono: var(--os-font-mono);
--font-display: var(--os-font-display);
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 8px;
--radius-xl: 8px;
--radius-2xl: 8px;
--radius-3xl: 8px;
--radius-4xl: 8px;
```

Lệnh không đụng tới layout gốc. Bạn tự sửa phần đó:

```tsx
// layout.tsx: the font variables and "dark" go on <html>, not on <body>
const sans = Inter({ subsets: ['latin', 'vietnamese'], variable: '--font-inter' })
const display = Plus_Jakarta_Sans({ subsets: ['latin', 'vietnamese'], variable: '--font-jakarta' })
const mono = IBM_Plex_Mono({ subsets: ['latin', 'vietnamese'], weight: '400', variable: '--font-plex-mono' })
<html className={`dark ${sans.variable} ${display.variable} ${mono.variable}`}>
```

Vite: trong `index.html`, đặt `class="dark"` trên `<html>` và nạp phông chữ bằng `<link>` Google Fonts ở trên.

## Màu sắc <!-- en: 013d7ee6 -->

- 90–95% mỗi màn hình là đen, trắng và xám. Chỉ trạng thái công việc, trạng thái agent và mức ưu tiên có màu. Không có màu nhấn và không có giao diện sáng.
- `bg` là nền trang, `surface` là thẻ, popover hoặc cột kanban, `surface-raised` là dòng được làm nổi hoặc chip. Thẻ công việc dùng `bg` với một đường viền.
- `text` là chữ chính và nút chính. `muted` là chữ phụ.
- `border` chia các vùng. `border-strong` là viền của ô nhập và nút phụ, vì viền này phải nhìn thấy được.
- Độ tương phản tối thiểu là 4.5:1 cho chữ và 3:1 cho chấm và viền của phần tử điều khiển.
- Trạng thái luôn gồm một chấm màu và một nhãn chữ, không bao giờ chỉ có màu. Nhãn dùng `text` hoặc `muted`; màu trạng thái không phải màu chữ.

| Trạng thái | Token | `data-status` | Ý nghĩa |
|---|---|---|---|
| Chờ xếp lịch | `status-backlog` | `backlog` | Chưa lên lịch |
| Cần làm | `status-todo` | `todo` | Sẵn sàng để bắt đầu |
| Đang làm | `status-progress` | `progress` | Đang được thực hiện |
| Đang duyệt | `status-review` | `review` | Đang chờ duyệt |
| Hoàn thành | `status-done` | `done` | Đã được duyệt |
| Bị chặn | `status-blocked` | `blocked` | Không thể làm tiếp |

| Mức ưu tiên | Token | `data-priority` | Ý nghĩa |
|---|---|---|---|
| P0 Nghiêm trọng | `priority-p0` | `p0` | Xử lý ngay |
| P1 Cao | `priority-p1` | `p1` | Làm trước |
| P2 Bình thường | `priority-p2` | `p2` | Theo thứ tự thường |
| P3 Thấp | `priority-p3` | `p3` | Có thể chờ |

- Mức ưu tiên không phải là trạng thái: P0 nói về mức ảnh hưởng, “Bị chặn” nghĩa là không thể làm tiếp, “Quá hạn” nghĩa là đã qua ngày hết hạn. “Quá hạn” là một tín hiệu chữ riêng, đặt cạnh ngày.
- Tô màu cho nhãn ưu tiên, một đường viền mảnh hoặc một biểu tượng. Không bao giờ tô đỏ cả thẻ.
- `priority-p0` cũng là màu của chữ báo lỗi và của hành động nguy hiểm như xóa hoặc hủy dữ liệu. Ngoài ra không gì có màu, kể cả mức thay đổi của KPI.
- Biểu đồ dùng trắng và các mức xám. Phân biệt các chuỗi dữ liệu bằng nhãn, kiểu nét hoặc độ đậm nhạt.

Trạng thái agent là việc agent đang làm lúc này. Nó không phải trạng thái công việc, và chỉ có bảy trạng thái dưới đây. Viết `<span class="os-agent-state" data-state="running">Running</span>`, hoặc đặt `data-state` trên một `os-node` trong sơ đồ. Chấm dùng token trạng thái; chỉ “Đang chạy” có nhịp đập.

| Trạng thái agent | `data-state` | Chấm | Ý nghĩa |
|---|---|---|---|
| Rảnh | `idle` | `backlog` | Không có việc gì |
| Đang chạy | `running` | `progress` | Đang làm việc |
| Đang chờ | `waiting` | `todo` | Chờ thông tin đầu vào, một công cụ hoặc một agent khác |
| Cần duyệt | `approval` | `review` | Xin phép một người trước khi làm |
| Xong | `done` | `done` | Lượt chạy đã kết thúc; chưa ai duyệt kết quả |
| Lỗi | `failed` | `blocked` | Lượt chạy dừng vì lỗi |
| Ngoại tuyến | `offline` | `backlog` | Không liên lạc được |

- Lượt chạy đã kết thúc là “Xong”, không bao giờ là “Hoàn thành”: công việc của nó chuyển sang “Đang duyệt”, và chỉ quản trị viên mới đặt “Hoàn thành”.

## Kiểu chữ <!-- en: 5358c049 -->

- Plus Jakarta Sans chỉ dành cho H1 và H2, độ đậm 500–700. Inter dành cho mọi phần còn lại, độ đậm 400–600. IBM Plex Mono dành cho chữ kỹ thuật: mã công việc, các loại mã, mốc thời gian, số đếm, và dòng nhãn nhỏ viết hoa phía trên một khối (`os-eyebrow`).
- H1 là 48px (32px trên điện thoại), giãn chữ -2%. Trong màn hình sản phẩm, tên trang là `<h1>` nhưng có cỡ của H2: `font-size: var(--os-size-h2)`. H2 là 30px (24px trên điện thoại). Chữ nội dung là 14–16px, giãn dòng 1.5.
- Số dùng Inter với `font-variant-numeric: tabular-nums`, trừ phần chữ mono ở trên.
- Cả ba phông chữ phải nạp bộ ký tự tiếng Việt. Không dùng nét mảnh trong bảng.

## Bố cục <!-- en: d2cdfec4 -->

- Khoảng cách theo lưới 8px, và 4px cho khe hẹp. Dùng các token `--os-space-*`.
- Vùng chạm tối thiểu 44px trên màn hình cảm ứng. Khi dùng chuột, phần tử điều khiển cao 36px.
- Bố cục chạy tốt từ bề rộng 360px và trang không bị cuộn ngang. Bảng rộng và bảng kanban cuộn trong khung riêng của chúng.
- Số cột của trang: 4 trên điện thoại, 8 từ 640px, 12 từ 1024px, 16 từ 1920px. `os-grid` tự xuống hàng nên không cần tới các cột này.
- Mỗi vùng màn hình có một nút chính.
- KPI phải đọc được khi không có màu. Hiện số trước, rồi tới mức thay đổi.

## Lớp và chiều sâu <!-- en: a957060d -->

Chiều sâu đến từ các bậc `bg` → `surface` → `surface-raised` và đường viền 1px. Không đổ bóng, không phát sáng mạnh, không làm mờ kiểu kính.

## Hình dạng <!-- en: 199594e0 -->

- Góc bo là 8px, hoặc 4px cho phần nhỏ như chip. Nút bo 8px, không bo tròn hai đầu. Chỉ chấm và ảnh đại diện có hình tròn. Trong Tailwind, `rounded-sm` là 4px và mọi cỡ lớn hơn đều là 8px.
- Đường viền dày 1px.
- Biểu tượng là Lucide, nét 1.5–2px: `lucide-react` trong React, SVG đặt thẳng trong HTML. Không dùng emoji làm biểu tượng, trừ trong tin nhắn Telegram.
- Ảnh chụp có màu trung tính, sạch và ít bão hòa.

Biểu tượng: mỗi nghĩa một tên. Đây là tên trong `lucide-react`; với HTML, đặt thẳng SVG của đúng biểu tượng đó. Nghĩa nào không có ở đây thì chọn một biểu tượng Lucide bất kỳ. Chỉ dùng biểu tượng Radix khi Lucide không có.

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

Vai trò agent là một hình đa giác trên thẻ agent, luôn đi cùng tên vai trò bằng chữ. Số cạnh không bao giờ đổi theo trạng thái.

| Vai trò agent | `data-role` | Số cạnh | Ý nghĩa |
|---|---|---|---|
| Đơn lẻ | `atomic` | 3 | Làm một thao tác |
| Công việc | `task` | 4 | Làm xong một công việc |
| Chuyên môn | `specialist` | 5 | Làm trong một lĩnh vực |
| Quy trình | `workflow` | 6 | Chạy một chuỗi bước cố định |
| Điều phối | `orchestrator` | 8 | Giao việc cho các agent khác |

Logo:

- Dùng `<span class="os-logo">88OS</span>`. `font-size` đặt kích thước, còn `color` đặt màu của cầu chấm và chữ. Ví dụ nằm trong `components/logo.html`.
- Khoảng trống quanh logo ít nhất bằng chiều cao của chữ số “8”.
- Giữ nguyên tỉ lệ và độ tương phản cao: sáng trên nền tối, hoặc tối trên nền sáng.
- Không bẻ cong chữ, không chuyển màu, không phát sáng, không viền màu. Không vẽ lại logo và không ghép một bản thay thế từ phông chữ hay chấm khác.

Họa tiết pixel là hình tĩnh cho ảnh bìa, slide hoặc phần ngăn giữa các mục. Mỗi họa tiết có một ý nghĩa, nên hãy chọn theo điều trang muốn nói, không theo vẻ ngoài:

| Họa tiết | `data-pattern` | Tượng trưng cho | Dùng cho |
|---|---|---|---|
| Ma trận | `matrix` | Cấu trúc | Dữ liệu và hệ thống có trật tự |
| Trường lực | `field` | Trí tuệ | AI, tri thức, tín hiệu |
| Chấm rải | `dither` | Tính toán | Xử lý và tự động hóa |
| Quỹ đạo | `orbital` | Điều phối | Một agent chỉ huy các agent khác |
| Tỏa tròn | `radial` | Phân phối | Một nguồn đi ra nhiều kênh |
| Cụm | `cluster` | Cộng tác | Người và agent làm việc như một nhóm |

- Dùng `<div class="os-pattern" data-pattern="matrix" aria-hidden="true"></div>`. `width` đặt kích thước (320px khi bạn không đặt), còn `color` đặt màu: trắng, hoặc đen trên nền sáng.
- Hiệu ứng hạt hoặc họa tiết, không bao giờ có cả hai trên một màn hình. Phần mở đầu, trạng thái đang tải và trạng thái trống dùng hiệu ứng hạt. Ảnh bìa, slide và phần ngăn giữa các mục dùng cái nào cũng được.
- Mỗi màn hình có tối đa một họa tiết, đặt cạnh chữ và không bao giờ nằm sau chữ. Họa tiết không chuyển động, và không phải là logo, biểu tượng hay trạng thái.

## Chuyển động và tương tác nhỏ <!-- en: a4c8ca44 -->

- Chuyển động giải thích một thay đổi trạng thái, không bao giờ để trang trí. Giao diện sản phẩm dùng CSS transition với `--os-duration-*` và `--os-ease`. Ghi rõ tên thuộc tính; không bao giờ dùng `transition: all`.
- `fast` cho rê chuột và nhấn, `base` cho menu và thông báo nhanh, `slow` cho hộp thoại và bảng bên.
- Mọi chuyển động phải tôn trọng `prefers-reduced-motion`. Các token thời lượng tự về 0ms; chuyển động viết bằng script phải tự xử lý.
- Hiệu ứng hạt là tín hiệu của hệ thống. Dùng cho phần mở đầu, trạng thái đang tải hoặc trạng thái trống, mỗi màn hình một canvas. Mỗi lần đổi kiểu hạt mất 600–1600ms, với ease-in-out; khi người dùng giảm chuyển động, hiệu ứng hạt chỉ là một khung hình tĩnh. Không bao giờ đặt sau dữ liệu dày đặc, và không bao giờ thay cho ảnh sản phẩm hay dữ liệu thật.
- Trong sơ đồ quy trình, `data-state="running"` trên `<path>` của đường nối cho các chấm chạy dọc theo đường. Chỉ dùng ở bước đang chạy.
- GSAP chỉ dành cho trang tiếp thị: phần mở đầu xuất hiện và nội dung hiện dần khi cuộn. Không có hiệu ứng cuộn nào khác, không ghim phần tử, không parallax.

| `data-particle` | Dùng cho |
|---|---|
| `wave` | Phần mở đầu, kiểu mặc định |
| `attract` | Tiếp nhận: công việc hoặc dữ liệu đang vào |
| `disperse` | Tăng trưởng và mở rộng |
| `orbit` | Xử lý liên tục |
| `sphere` | Fabric Core, và lúc chờ agent |

Canvas để trống cho tới khi đoạn mã này chạy. Đặt nó ở cuối `<body>`, đặt kích thước cho canvas bằng CSS trừ khi nó nằm trực tiếp trong `os-hero` hoặc `os-empty`, và gọi lại `initParticleFields()` nếu sau đó bạn chèn thêm canvas:

```html
<script type="module">
  import { initParticleFields } from './88os/particle-field.js'
  initParticleFields() // every <canvas data-particle>
</script>
```

Trên trang tiếp thị, viết phần mở đầu như trong `components/motion.html` rồi thêm đoạn dưới đây. Khi không có GSAP, nội dung vẫn hiện sẵn, nên đừng bao giờ ẩn nó bằng CSS. Nhóm `data-reveal` để trống cho tới khi được cuộn vào màn hình, kể cả khi chụp ảnh toàn trang:

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js" integrity="sha384-3vCAhD+a3BOliP3QqjQINn6ZWiZxoqu0WFxX5ZQZgqekDZuSb1mJBrrLMmu94H8f" crossorigin="anonymous"></script>
<script type="module">
  import { heroEntrance, revealOnScroll } from './88os/scroll-motion.js'
  if (window.gsap) {
    heroEntrance(gsap) // elements with data-enter
    revealOnScroll(gsap) // children of data-reveal
  }
</script>
```

Các module, logo và họa tiết cần có máy chủ; chúng không nạp được từ `file://`. Để xem một trang tĩnh, chạy `npx serve@14.2.8 -l tcp://127.0.0.1:4888 .`.

React: dùng `<ParticleCanvas mode="wave" />` trong `components/88os/`; đổi `mode` thì các hạt chuyển dần sang hình mới. Với `<canvas data-particle>` thường, gọi `useEffect(() => initParticleFields(ref.current!), [])` ở phần tử cha. Để dùng các hàm GSAP, chạy `npm install gsap @gsap/react` rồi gọi chúng trong một client component. Mỗi hàm trả về hàm dọn dẹp của nó:

```tsx
useGSAP(() => heroEntrance(gsap, ref.current!), { scope: ref })
useGSAP(() => revealOnScroll(gsap, ref.current!), { scope: ref })
```

Khi không dùng React, giữ lại biến của trường hạt để đổi kiểu một cách mượt mà: `const field = createParticleField(canvas, { mode: 'attract' })`, sau đó `field.setMode('orbit')`, và `field.destroy()` khi nó rời khỏi trang. GSAP miễn phí, nhưng giấy phép cấm dùng trong các công cụ dựng chuyển động không cần code cạnh tranh với Webflow.

## Giọng văn và chiến lược nội dung <!-- en: 92213f0b -->

- Mỗi màn hình và mỗi tin nhắn của bot chỉ dùng một ngôn ngữ: ngôn ngữ mà dự án đang viết. `lang="en"` do bộ khởi tạo như create-next-app ghi sẵn và chữ chép từ kit này không tính là nội dung của dự án. Khi dự án chưa có nội dung, hoặc nội dung lẫn nhiều ngôn ngữ, hãy hỏi nên dùng ngôn ngữ nào. Nếu không hỏi được, dùng tiếng Anh khi chưa có nội dung, và dùng ngôn ngữ của phần mô tả và báo lỗi khi nội dung bị lẫn. Với dự án có nhiều bản ngôn ngữ, mỗi bản dùng một ngôn ngữ.
- Kit này viết bằng tiếng Anh. Khi dự án dùng ngôn ngữ khác, hãy dịch mọi chữ mà người dùng đọc, kể cả các nhãn được nhắc tới trong tài liệu này: trạng thái, trạng thái agent, vai trò agent, mức ưu tiên, nút, “Dữ liệu mẫu”. Chỉ tên riêng và thuật ngữ giữ tiếng Anh: 88OS, “Intelligence in Motion”, Agent, MCP, P0–P3. Không bao giờ dịch tên class hay giá trị `data-*`. “Xong” (lượt chạy đã kết thúc) và “Hoàn thành” (công việc đã được duyệt) phải là hai từ khác nhau.
- Trong React, truyền chữ đã dịch qua `labels`, một prop `…Label`, `unit` hoặc `detail`, hoặc làm nội dung bên trong `StatusBadge` và `PriorityTag`. Đặt `lang` trên `<html>`.
- Câu thương hiệu là “Intelligence in Motion”. Không viết khẩu hiệu nào khác.
- Nút bắt đầu bằng động từ và chỉ viết hoa chữ đầu câu: “Tạo công việc”, “Xem chi tiết”.
- Ngắn và cụ thể. Báo lỗi phải nói điều gì đã xảy ra và cần làm gì tiếp: “Chưa lưu được công việc. Hãy kiểm tra kết nối rồi thử lại.”
- Ghi nhãn “Dữ liệu mẫu” cho các con số minh họa. Không bao giờ trình bày số tự nghĩ ra như số thật.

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

Telegram Mini App: bắt đầu từ `templates/telegram-mini-app.html`. Trang này nạp `https://telegram.org/js/telegram-web-app.js`, đặt màu các thanh của Telegram thành `bg` và chừa chỗ cho vùng an toàn. Kiểm tra `initData` trên máy chủ. Không bao giờ cấp quyền dựa vào `initDataUnsafe`.

## Thành phần <!-- en: e8d7a8ce -->

Mỗi file chứa các ví dụ. Chỉ chép phần nằm bên trong `<section data-example>`, không chép chính thẻ section; `data-use` của nó nói khi nào nên dùng.

| File | Dùng cho |
|---|---|
| `@components/logo.html` | Logo, logo nhỏ, chỉ cầu chấm, logo trên nền sáng |
| `@components/patterns.html` | Sáu họa tiết pixel, và đầu mục có họa tiết |
| `@components/motion.html` | Phần mở đầu có hiệu ứng hạt, hiện dần khi cuộn |
| `@components/buttons.html` | Hành động: chính, mặc định, ghost, nguy hiểm, biểu tượng, đang xử lý |
| `@components/forms.html` | Ô nhập, lỗi, ô chọn, ô nhập nhiều dòng, hộp kiểm, nút chọn |
| `@components/badges.html` | Trạng thái, mức ưu tiên, quá hạn, nhãn trung tính |
| `@components/cards.html` | Thẻ công việc, ô KPI, thẻ nội dung |
| `@components/data.html` | Bảng, danh sách gọn, bảng kanban, biểu đồ đường |
| `@components/overlays.html` | Hộp thoại, thông báo nhanh, bảng lệnh |
| `@components/navigation.html` | Thanh trên cùng, tab, thanh ứng dụng |
| `@components/fabric.html` | Khối agent và sơ đồ quy trình |
| `@components/agents.html` | Thẻ agent, tiến độ công việc, lượt chạy lỗi, thẻ duyệt, thẻ máy tính đám mây, dòng file kết quả |
| `@components/states.html` | Trống, đang tải, đang chờ agent, trạng thái agent và lỗi |

Trang mẫu là những trang hoàn chỉnh. Các liên kết như `#task-031`, nút và biểu mẫu trong đó chỉ giữ chỗ: hãy nối từng cái vào chức năng thật hoặc bỏ đi. Trang nào có hàm được đánh dấu `Connect` thì thay phần thân hàm bằng lời gọi tới máy chủ của bạn và giữ nguyên phần còn lại: nó đã khóa nút, hiện lỗi và giữ những gì người dùng đã gõ. `fetch` không báo lỗi khi gặp 401 hay 500: hãy kiểm tra `response.ok`. Đặt giới hạn thời gian bằng `AbortSignal.timeout()`, vì trang sẽ chờ câu trả lời.

| File | Kích thước | Dùng cho |
|---|---|---|
| `@templates/landing-hero.html` | Tự co giãn | Trang tiếp thị: phần mở đầu có hiệu ứng hạt, quy trình, ba ý chính |
| `@templates/task-dashboard.html` | Tự co giãn | Tổng quan: KPI, biểu đồ, bảng |
| `@templates/kanban-board.html` | Tự co giãn | Bảng kanban có hộp thoại tạo công việc |
| `@templates/login.html` | Tự co giãn | Đăng nhập: email và mật khẩu, Google, sai mật khẩu |
| `@templates/settings-form.html` | Tự co giãn | Biểu mẫu dài: chia nhóm, kiểm tra lỗi, thanh lưu, vùng nguy hiểm |
| `@templates/ai-chat.html` | Tự co giãn | Trò chuyện với agent: trạng thái, file, công việc và tiến độ trong câu trả lời |
| `@templates/agent-approval.html` | Tự co giãn | Yêu cầu từ agent: yêu cầu đang xem, yêu cầu đang chờ, yêu cầu đã quyết định |
| `@templates/telegram-mini-app.html` | Rộng 360–430px | Danh sách công việc trong Telegram |
| `@templates/social-cover.html` | 1080 × 1350 | Ảnh bài đăng mạng xã hội |
| `@templates/pitch-slide.html` | 1920 × 1080 | Một slide có sơ đồ agent |

- HTML thuần: chép file vào cạnh thư mục `88os/` và đổi mọi `../` thành `./88os/`. Giữ `./`: thiếu nó, các lệnh import trong script sẽ hỏng.
- Next.js: giữ cấu trúc và các class `os-*`, nhưng lấy nút, ô nhập và hộp thoại từ shadcn/ui. Chuyển các luật trong `<style>` sang CSS toàn cục: CSS Module sẽ đổi tên các class `os-*` trong đó. Viết lại `<script>` thành state và hàm xử lý sự kiện của React. Layout đã nạp sẵn phông chữ và CSS; xuất tiêu đề qua `metadata`, còn `theme-color` và `viewport-fit=cover` qua `viewport` (`themeColor`, `viewportFit`). Nạp script của Telegram trong layout gốc bằng `<Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />`, nếu không nó sẽ tới sau effect cần dùng nó.
- Thay dữ liệu mẫu, hoặc giữ nhãn “Dữ liệu mẫu”.
- Ảnh và slide được dàn trang ở một nửa kích thước rồi phóng gấp đôi bằng `zoom: 2`, nên token không đổi và chữ vẫn dễ đọc. Khổ khác cũng làm như vậy. Khi trang đang được máy chủ phục vụ, xuất PNG đúng kích thước: `npx playwright@1.66.1 screenshot --channel=chrome --viewport-size=1080,1350 --wait-for-timeout=1500 http://127.0.0.1:4888/social-cover.html cover.png`.

Các thành phần React, được cài trong `components/88os/`. Chúng tạo ra các class `os-*`, nên mọi điều ở trên đều áp dụng. Không bao giờ sửa chúng; mỗi lần cập nhật sẽ ghi đè. Khi thiếu thư mục này, chạy lệnh cài ở mục Tổng quan, hoặc dùng HTML trong `components/*.html`:

| Thành phần | Công dụng |
|---|---|
| `<BrandLogo />` | Logo; `markOnly` để chỉ hiện cầu chấm |
| `<ParticleCanvas mode="wave" />` | Hiệu ứng hạt trong `os-hero` hoặc `os-empty` |
| `<StatusBadge status="progress" />` | Trạng thái; `as="h2"` khi nằm ở đầu cột của bảng kanban |
| `<PriorityTag priority="p1" />` | Mức ưu tiên. Chữ đặt bên trong nó hoặc bên trong `StatusBadge` sẽ thay nhãn tiếng Anh |
| `<KpiTile label="Open tasks" value={128} change="+8 vs last week" />` | KPI, đặt trong `os-grid` |
| `<TaskCard taskId="TASK-031" priority="p0" owner="@member" due="Due today" status="progress"><Link href="/tasks/31">MCP Sync Server</Link></TaskCard>` | Thẻ công việc; liên kết chính là tên. `priorityLabel` và `statusLabel` thay các nhãn tiếng Anh |
| `<AgentNode name="Research Agent" state="running" />` | Agent hoặc một bước trong sơ đồ; `detail` thay dòng chữ nhỏ, nên hãy giữ trạng thái trong đó: “Lỗi · 2 phút trước” |
| `<AgentCard name={<Link href="/agents/7">Research Agent</Link>} agentRole="specialist" state="running" />` | Agent trong danh sách, đặt trong `os-grid`; liên kết phủ cả thẻ. Trong sơ đồ, dùng `AgentNode` |
| `<TaskProgress title="Competitor report" done={3} total={5} />` | Các bước đã xong thật |
| `<ApprovalCard requestId="r12" revision={7} action="Publish 12 posts" requestedBy="Publish Agent" permission="Post to Facebook" expires="24 Dec 17:00" onApprove={approve} onReject={reject}>{content}</ApprovalCard>` | Một yêu cầu cần người quyết định. `content` là nội dung agent đã chuẩn bị; thẻ hiện nó phía trên các nút, kèm một tiêu đề. `approve(requestId, revision)` và `reject(requestId, revision, reason)` trả về câu chữ cần hiện khi máy chủ từ chối, hoặc không trả về gì khi máy chủ chấp nhận; sau đó hãy cập nhật `status`. `fetch` không báo lỗi khi gặp 403 hay 409: hãy kiểm tra `response.ok`. Bỏ cả hai với người không có quyền quyết định. `status`, `decidedBy` và `reason` cho thấy quyết định; đặt `primary={false}` cho mọi thẻ trong danh sách, trừ thẻ đang chọn |
| `<CloudComputerCard name="Cloud Computer 01" cpu={32} memory={68} storage={null} />` | Mức dùng của một máy, tính theo phần trăm; `null` hiện “n/a” |
| `<ArtifactRow name="Market Intelligence.pdf" author="Research Agent" version="1.2" href="/artifacts/9" as={Link} />` | File do agent làm ra, đặt trong `<ul className="os-list">` |
| `<AppDock>` | Ba đến năm liên kết có biểu tượng `os-icon` |

Luật cho các thành phần:

- React: dùng shadcn/ui cho các phần cơ bản như nút, ô nhập, hộp thoại và tab. Dùng các thành phần trong `components/88os/`, và các class `os-*` cho những phần 88OS còn lại: phần mở đầu, thẻ nội dung, danh sách gọn, bảng kanban, biểu đồ đường, thanh trên cùng, sơ đồ quy trình, trạng thái trống và đang tải. Không làm thêm một bộ thứ hai cho bên nào. `<Button variant="outline">` là nút phụ (`os-btn`).
- HTML thuần: dùng các class `os-*` cho mọi thứ. Dàn trang bằng `os-row`, `os-stack` và `os-grid`; phần CSS bố cục còn lại do bạn viết, dùng các token.
- Tab và bảng lệnh chỉ là bố cục: dự án tự viết phần hoạt động, kể cả phím mũi tên. Ẩn thông báo nhanh sau khoảng 5 giây bằng `hidePopover()`.
- `os-flow` nằm trong `os-fabric`, và chính khung ngoài này quyết định khi nào sơ đồ xếp dọc.
- Thẻ công việc hiện mã, tên, người làm, mức ưu tiên, hạn và trạng thái. Bảng kanban có một cột cho mỗi trạng thái đang dùng, kể cả “Bị chặn”. Trên bảng kanban, đầu cột đã ghi trạng thái nên thẻ bỏ phần này. Danh sách công việc của riêng một người thì bỏ tên người làm.
- Thẻ duyệt nói điều gì sắp xảy ra, ai yêu cầu, cần quyền gì và khi nào hết hạn. Cả bốn thông tin đều đến từ máy chủ, không bao giờ lấy từ chữ do agent viết trong trình duyệt. Nút “Duyệt” và “Từ chối” gửi kèm số phiên bản đang hiện trên màn hình; máy chủ từ chối phiên bản cũ, yêu cầu đã hết hạn và người không có quyền quyết định.
- Nội dung agent đã chuẩn bị nằm trong thẻ, phía trên các nút, đầy đủ và dưới một tiêu đề nói rõ điều đó: đoạn chữ sẽ gửi, bảng các giá trị sẽ đổi, hoặc danh sách file dạng `os-list`. Tải nội dung từ máy chủ theo đúng phiên bản đang hiện. Hiện nó dưới dạng chữ, không bao giờ dưới dạng HTML, và giữ các chỗ xuống dòng (`white-space: pre-wrap`). Nó bổ sung cho bốn thông tin trên và không bao giờ thay thông tin nào. Khi nội dung chưa tải xong thì chưa hiện nút; trong React, bỏ `onApprove` và `onReject`.
- Từ chối phải có lý do. Sau khi bấm, cả hai nút bị khóa tới khi máy chủ trả lời; nếu có lỗi thì hiện lỗi và mở khóa hai nút. Trong danh sách, chỉ thẻ đang chọn có nút chính.
- Lượt chạy lỗi nói điều gì đã làm nó dừng, đã xong những gì và còn lại gì, rồi đưa ra nút “Thử lại”. Nút gửi mã của lượt chạy và bị khóa tới khi máy chủ trả lời; nếu có lỗi thì hiện lỗi và mở khóa nút. Máy chủ chỉ chạy lại một lượt đúng một lần, kiểm tra những gì đã xong thật, và chỉ làm phần còn lại.
- Thanh tiến độ và thanh mức dùng chỉ hiện số thật. Khi chưa biết giá trị, bỏ `<meter>` và ghi “n/a”: thanh trống sẽ bị đọc là 0.
- Thiết kế đủ mọi trạng thái: mặc định, rê chuột, được focus, bị tắt, đang tải, trống và lỗi. Focus của bàn phím luôn nhìn thấy được.
- Phần tử bấm được dùng `cursor: pointer`; phần tử bị tắt dùng `not-allowed`.
- Nạp CSS cũ của dự án trong một layer, nếu không nó sẽ đè lên kit này: `@import "legacy.css" layer(base)`.

Khả năng tiếp cận. Mục tiêu là WCAG 2.2 AA; danh sách này là những điều cần kiểm tra, không phải lời khẳng định rằng một trang đã đạt chuẩn:

- Mọi thứ dùng được chỉ với bàn phím, theo thứ tự hợp lý, và thanh ghim cố định hay hộp thoại không bao giờ che phần tử đang có focus.
- Mọi phần tử điều khiển đều có tên: một nhãn nhìn thấy được, hoặc `aria-label` trên nút chỉ có biểu tượng. Báo lỗi là chữ nằm cạnh ô của nó, được nối bằng `aria-describedby`.
- Chữ có thể phóng tới 200% và trang có thể phóng tới 400% mà không mất gì. Khi đó khung nhìn rộng 320px, hẹp hơn mức 360px mà bạn thiết kế.
- Thứ gì kéo được thì cũng phải di chuyển được bằng nút hoặc menu.
- Thay đổi không làm chuyển focus phải được trình đọc màn hình đọc lên: `role="status"`, hoặc `role="alert"` cho lỗi.
- Trang đăng nhập cho phép dán và dùng trình quản lý mật khẩu.

## Nên và không nên <!-- en: 78fdffd0 -->

| Nên | Không nên |
|---|---|
| `color: var(--os-muted)` hoặc `text-os-muted` | Mã màu hex, `text-white`, `bg-zinc-900`, `bg-blue-500` |
| Chấm kèm nhãn cho trạng thái | Chỉ có chấm màu, hoặc tô màu cả thẻ |
| Nền phẳng và viền 1px | Chuyển màu, phát sáng, `backdrop-blur`, `shadow-lg` |
| Góc bo 4px và 8px | Nút bo tròn hai đầu, thẻ bo 16px |
| Khoảng trống và một hành động rõ ràng | Nhiều nút chính nằm cạnh nhau |
| Hiệu ứng hạt ở phần mở đầu hoặc trạng thái trống | Hiệu ứng hạt phía sau bảng hoặc bảng kanban |

`theme-color` và các hàm màu của Telegram, như `setHeaderColor`, cần mã màu hex, không nhận `var()`. Trong thẻ meta, viết mã hex của `bg`; trong script, đọc nó bằng `getComputedStyle`, như trong `templates/telegram-mini-app.html`.

Nếu thật sự cần một ngoại lệ (màu logo của đối tác), hãy hỏi trước, rồi đánh dấu dòng đó bằng `os-allow: <reason>`.
