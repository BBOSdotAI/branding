There are two themes, dark and light. Dark is the default. Both are temporary, until the foundation is decided.

## Choose a theme

Set `data-theme` on `<html>`:

```tsx
<html lang="en" data-theme="light">
```

It changes the variables, the native controls and the scroll bars.

## Follow the setting of the reader

The package does not follow the system by itself, because many products have one look. To follow it, set the attribute before the page is drawn. In Next.js, put a script in the root layout:

```tsx app/layout.tsx
const followSystem = "document.documentElement.dataset.theme = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'"

// suppressHydrationWarning: the script sets data-theme before React starts.
<html lang="en" suppressHydrationWarning>
  <body>
    <script dangerouslySetInnerHTML={{ __html: followSystem }} />
    {children}
  </body>
</html>
```

If you also have a switch, store the choice and read it in the same script.

## A part of the page

A part can have the other theme. It needs its own background and text colour, because those are inherited from the page:

```tsx
<section data-theme="light" style={{ background: 'var(--os-bg)', color: 'var(--os-text)' }}>
```

Everything that opens over the page, such as a `Dialog`, a `Menu` or a `Toaster`, opens in `<body>`, so it takes the theme of the page. Pass `container` to open it inside the part.

## Check both

Contrast is tested for both themes: 4.5:1 for text, 3:1 for dots and the outlines of controls. Colours of your own need the same check. In the Library, every preview has a switch for the theme.

To make a theme of your own, see [Theming](/docs/customization/theming).
