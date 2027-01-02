A theme is a CSS file that sets `--os-*` variables. It needs no build step and no change in a component.

```css app/theme.css
:root {
  --os-radius: 8px;
  --os-radius-sm: 4px;
  --os-radius-lg: 12px;
  --os-size-body: 17px;
}
```

Import it once in the root layout. Outside a layer, or in the layer `theme` or `base`, it wins over the defaults.

## Choose an accent

The system is black and white. `--os-accent` is the one colour that a project adds. It goes to the primary button, to what is chosen or in progress, to the keyboard focus, the line of a chart and the particles. Status, priority and errors keep their own colours.

Set it for both themes, together with the colour of the text on it:

```css app/theme.css
:root,
[data-theme="dark"] {
  --os-accent: #6aa5ff;
  --os-on-accent: #000000;
}

[data-theme="light"] {
  --os-accent: #0b57d0;
  --os-on-accent: #ffffff;
}
```

You do not have to write this by hand. The **Theme** button at the top of this site has four colours that are tested in both themes. Choose one, and the whole site takes it, the Library too. Then press **Copy theme** and paste the result into your file.

A colour of your own needs 4.5:1 against `--os-on-accent`, and 4.5:1 against the page where it is used for text.

## Change a colour

A colour differs between the dark and the light theme, so set it for both:

```css app/theme.css
:root,
[data-theme="dark"] {
  --os-surface: #101418;
}

[data-theme="light"] {
  --os-surface: #f1f4f7;
}
```

Check the contrast after that: 4.5:1 for text on its surface, 3:1 for dots and the focus ring. The defaults keep to it, and a change of one colour can break several pairs.

## Change the fonts

Load the font, then name it:

```css app/theme.css
:root {
  --os-font-sans: "Source Sans 3", system-ui, sans-serif;
}
```

Headings follow. To give them a font of their own, set `--os-font-display` too.

## A theme for a part of the page

Set the variables on any element, and what is inside follows. Five things to know:

- A dialog opens in `<body>`, so it does not get them. Pass `container` with a ref to an element inside the part. A transform or a z-index on that element, or above it, traps the dialog there.
- A part that changes `--os-font-sans` sets `--os-font-display` too, because headings read it from `:root`.
- A part that changes `--os-text` sets `--os-accent` too, unless you have chosen an accent.
- A part that changes `--os-accent` sets `--os-ring` too, the colour of the keyboard focus: `color-mix(in srgb, var(--os-accent) 75%, transparent)`.
- A part that changes `--os-priority-p0` sets `--os-danger` too.
- A part needs its own `background` and `color`.

## What a theme cannot take away

Some things hold in every theme. A control on a touch screen is at least as high as `--os-touch`. Transitions stop when the person asks for less motion. The keyboard focus is visible. The status is always written, not only coloured.

## Before you change much

`88os check` reports a hex colour also in a theme, because it cannot tell a theme from a mistake. Say why on the same line, and it is accepted:

```css
--os-surface: #101418; /* os-allow: colours of the customer */
```

For a product of 88OS, ask before you leave the brand. For your own product, a theme is the right place to do it. The license does not cover the 88OS name and logo.
