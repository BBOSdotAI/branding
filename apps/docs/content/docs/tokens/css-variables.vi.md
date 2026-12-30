<!-- en: 60f94b4d -->
Chỗ nào định viết một giá trị thì dùng biến:

```css
.note {
  padding: var(--os-space-4);
  border: var(--os-stroke) solid var(--os-border);
  border-radius: var(--os-radius);
  background: var(--os-surface);
  color: var(--os-muted);
}
```

Các biến đi kèm `@88os/core/styles.css`. Trang không dùng React có thể chỉ nạp biến, từ `@88os/core/tokens.css`.

Media query không đọc được biến. Ở đó hãy viết bề rộng bằng số: số cột của trang đổi ở 640px, 1024px và 1920px.
