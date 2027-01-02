<!-- en: d8e0603e -->
Phần lớn thời gian bạn viết kiểu dáng quanh các thành phần: bố cục trang là của bạn. Muốn đổi chính thành phần, ưu tiên prop, rồi đến biến, rồi đến class.

## Bố cục

Không có thành phần dàn trang. Hãy dùng CSS với các biến khoảng cách, như mọi màn hình trong Thư viện. [Khoảng cách](/docs/foundations/spacing) có bề rộng trang và lưới.

## Class trên thành phần

Mọi thành phần nhận `className` và `style`, và chúng vào phần tử ngoài cùng:

```tsx
<Button className="send">Send</Button>
```

```css
.send {
  justify-self: end;
}
```

Class của bạn luôn thắng, vì kiểu dáng của gói nằm trong CSS layer còn của bạn thì không. Không bao giờ cần `!important`.

Dùng class cho vị trí và bề rộng của thành phần. Với màu và góc bo thì dùng biến, để nó vẫn theo theme. Đừng chọn vào bên trong thành phần: tên class và phần tử của nó có thể đổi ở bất kỳ phiên bản nào.

## Tailwind

Các layer có cùng thứ tự với Tailwind 4, nên class tiện ích thắng thành phần, còn phần reset thì thua:

```tsx
<Card className="mt-6 max-w-md">…</Card>
```

Bảng màu của Tailwind không thuộc hệ thống. Viết màu là `text-(--os-muted)`, không phải `text-gray-500`: `88os check` báo lỗi cách thứ hai.

## StyleX

Dự án dùng StyleX truyền kết quả của `stylex.props`. Kiểu dáng đó thắng khi nằm trong layer đứng sau `components`, hoặc không nằm trong layer nào:

```tsx
<Button {...stylex.props(styles.send)}>Send</Button>
```

## CSS cũ

Stylesheet nằm ngoài mọi layer thắng các thành phần, kể cả với selector yếu như `button`. Hãy nạp nó trong một layer:

```css
@import "legacy.css" layer(base);
```
