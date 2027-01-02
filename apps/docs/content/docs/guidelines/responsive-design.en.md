One page works on a phone, a laptop and a wide screen. Design from 360px up, and check at 320px: that is what a person sees who zooms a 1280px window to 400%.

## What changes with the screen

| Width | Columns | What happens |
|---|---|---|
| A phone | 4 | One column. What stood beside goes below |
| From 640px | 8 | Two cards fit in a row |
| From 1024px | 12 | A side column fits beside the content |
| From 1920px | 16 | The page stays centred and does not stretch |

Write the small screen first, and add to it with `min-width`. A media query cannot read a CSS variable, so the widths stand in your CSS as numbers.

```css
.cards { display: grid; gap: var(--os-space-4); }

@media (min-width: 640px) { .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
```

## What changes by itself

Some tokens depend on the device. Use the name, and the size comes with it:

- `--os-size-display`, `--os-size-h1` and `--os-size-h2` are smaller on a phone.
- `--os-control` is 36px with a mouse and 44px on a touch screen.
- The durations of transitions are 0 when the person asks for less motion.

## Wide content

The page never scrolls sideways. What is wider than the screen scrolls inside its own frame:

- A [Table](/library/primitive/table) and a [KanbanBoard](/library/component/kanban-board) bring that frame. The arrow keys scroll it.
- `pinFirst` keeps the first column of a wide table in view.
- In a grid, write `minmax(0, 1fr)` and not `1fr`: one long word would otherwise push the page apart.
- A long address or id breaks with `overflow-wrap: anywhere`.

## Touch

- What can be pressed is at least 44px high on a touch screen. The components do this. For a part of your own use `--os-touch`.
- Nothing is reached by hover alone. A [Tooltip](/library/primitive/tooltip) only adds to what is already on screen.
- What can be dragged can also be moved with a button or a menu.
- Three to five main areas fit in an [AppDock](/library/component/app-dock) at the bottom of the screen.

## What to check

1. At 320px nothing is cut off, and the page does not scroll sideways.
2. With text at 200% every word can still be read.
3. With the keyboard alone, a sticky bar never covers what has the focus.
4. In the longest language of your product, buttons and tabs still fit.
5. On a real phone: with the keyboard open, the field and its error can be seen.

The page widths and the spacing are on [Spacing](/docs/foundations/spacing). What to test beside the width is on [Accessibility](/docs/guidelines/accessibility).
