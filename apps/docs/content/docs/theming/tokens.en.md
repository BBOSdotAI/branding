A token is a named decision: `--os-bg` is the background of the page, whatever its colour is today. Components and screens use names, and a theme decides the values.

## Names say what a value is for

There is no `grey-500` to choose from. A colour is named after its place or its meaning: `tile`, `muted`, `border-strong`, `status-review`, `accent`. So a theme can turn the page light, or a project can take a colour, without a component knowing it.

| Group | Names | Used for |
|---|---|---|
| Color | `bg`, `tile`, `surface`, `text`, `border`, `accent`, `status-…`, `priority-…` | Surfaces, text, lines, the one colour of a project and the few signals |
| Type | `font-…`, `size-…`, `tracking-…` | Typefaces and text sizes |
| Size | `space-…`, `radius`, `radius-…`, `stroke`, `control`, `touch` | Spacing, corners, lines and the height of controls |
| Elevation | `shadow-card`, `shadow-overlay` | The shadow around a card, and around what opens over the page |
| Layer | `z-…` | What lies over what |
| Motion | `duration-…`, `ease-…` | How long a change takes, and its curve |

[CSS variables](/docs/theming/css-variables) lists all of them with their values.

## One file for the source

`packages/tokens/tokens.json` holds every token, in the format of the [Design Tokens Community Group](https://www.designtokens.org): a value is a `$value`. The styles of the components, the CSS of the package, this site, `DESIGN.md` and the command line read that file. Nothing repeats a value by hand.

A theme is a second file with only what differs, such as `packages/tokens/themes/light.json`.

## Values that follow the reader

Some tokens change with the device. A control is taller on a touch screen, headings are smaller on a phone, and the durations of transitions are 0 when the person asks for less motion. This is in the token, so your code uses the name and gets it for free.

## Rules of a look

The file also says what a look may use, such as gradients and shadows that are not tokens. `88os check` reads its limits from there, so a new foundation changes the check together with the values.

## Temporary for now

Both themes are marked `temporary` in the source, and the site shows that mark. When the foundation is decided, the values and the mark change. The names are meant to stay.
