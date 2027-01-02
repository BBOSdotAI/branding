---
'@88os/core': minor
'@88os/cli': minor
---

Eight new primitives, all experimental: `SegmentedControl`, `Slider`, `Combobox` (one choice or several), `Progress` (a bar or a ring), `Badge` from `@88os/core/plain-badge`, `Accordion`, `Breadcrumb` and `Pagination`. `StatusBadge` and `@88os/core/badge` are as before.

New props:

- `size` (`sm`, `md`, `lg`: 28, 36 and 44px) on Button, ButtonLink, Input and Select. A number on Input and Select is still the attribute of the browser. On a touch screen every size is at least 44px high.
- `variant="outline"` on Button and ButtonLink.
- `start` and `end` on Input, for an icon, a unit or a small button.
- `look="line"` on Tabs.

What people see:

- A field, a checkbox, a radio and a switch have no outline at rest: they are a lighter patch. The ring comes with the keyboard focus. With `prefers-contrast: more` and with forced colours the outlines are there.
- Everything that slides now has a quick edge in front and a slow edge behind: the switch, the thumb of Tabs, the highlight of Menu and CommandPalette. A popup starts with the place and the size of its button, and so does a Dialog.
- The list of Select takes this look where the browser can draw it (`appearance: base-select`).

New variables: `--os-ring`, `--os-field`, `--os-field-hover`, `--os-mark`, `--os-track`, `--os-duration-morph`, `--os-ease-morph` and `--os-ease-open`. `--os-ring` follows `--os-accent` on `:root`. A part of the page that changes `--os-accent` sets `--os-ring` too.

Nine items are now of the kind `component`, where they were `primitive`: `app-dock`, `command-palette`, `dense-list`, `empty-state`, `kpi-tile`, `line-chart`, `page-header`, `section-title` and `top-bar`. Names, exports and subpaths are the same.
