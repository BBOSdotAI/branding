<!-- en: 741c2e5b -->
Chỗ nào định viết một giá trị thì dùng biến:

```css
.note {
  padding: var(--os-space-4);
  border-radius: var(--os-radius);
  background: var(--os-tile);
  color: var(--os-muted);
}
```

Các biến đi kèm `@88os/core/styles.css`. Trang không dùng React có thể chỉ nạp biến, từ `@88os/core/tokens.css`.

Media query không đọc được biến. Ở đó hãy viết bề rộng bằng số: số cột của trang đổi ở 640px, 1024px và 1920px.
