Use a variable wherever you would write a value:

```css
.note {
  padding: var(--os-space-4);
  border: var(--os-stroke) solid var(--os-border);
  border-radius: var(--os-radius);
  background: var(--os-surface);
  color: var(--os-muted);
}
```

They come with `@88os/core/styles.css`. A page without React can load the variables alone, from `@88os/core/tokens.css`.

A media query cannot read a variable. Write the width as a number there: the page columns change at 640px, 1024px and 1920px.
