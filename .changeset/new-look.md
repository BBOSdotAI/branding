---
'@88os/core': minor
'@88os/cli': minor
---

- A new look. The colours, corners, sizes, shadows and times of the tokens have other values, in both themes. No name was removed or changed.
- New variables: `--os-accent` and `--os-on-accent` for the one colour of a project, `--os-tile`, `--os-selected`, `--os-radius-lg`, `--os-radius-full`, `--os-size-display`, `--os-shadow-card`, `--os-ease-out` and `--os-ease-bounce`.
- `--os-accent` follows `--os-text` on `:root`, so a theme that sets only `--os-text` and `--os-bg` keeps its colours. A part of the page that changes `--os-text` sets `--os-accent` too.
- In the light theme `--os-surface` is now white, like the page. A grey block of your own that used it takes `--os-tile`.
- `--os-font-display` is now the text font. A project that wants its own font for headings sets `--os-font-display`; `--font-jakarta` is no longer read.
- `--os-shadow-overlay` is no longer `none`.
- Dialog and CommandPalette take their corners from `--os-radius-lg`. A theme that sets `--os-radius` sets that one too.
- The design text, the guides and the copied screens follow the new look. `landing-hero` has larger type, a sphere of particles and a button that stops it; `social-cover` has a galaxy.
- `88os check` accepts a pill, `999px` or more, and the new corners up to 20px. It warns about "Plus Jakarta Sans".

What people see in the components. No export, prop or subpath was removed or renamed, and nothing was added to `dependencies`. With reduced motion everything below is at its end at once.

- What is on, chosen or in progress takes `--os-accent`: the primary button, the focus ring, Checkbox, Radio, Switch, the bars, the line of LineChart, a running AgentNode.
- Buttons, badges and tags are pills. A secondary button is a grey fill without an outline. Cards and popups have a light shadow in place of an outline; with forced colours the outline comes back. Headings are lighter.
- Button shrinks a little under a press. Checkbox and Radio fill and draw their mark, Switch stretches while held, and a field shakes once when it becomes invalid.
- Tabs is a group of pills with a thumb that slides to the open tab. A card that is a link comes up under the pointer.
- Menu, Popover, Tooltip, Dialog and CommandPalette grow from where they were opened. In Menu and CommandPalette one highlight slides from row to row. Toasts rise from below.
- KpiTile and the summary of LineChart roll the digits that changed. TaskProgress, CloudComputerCard and UsageMeter run to their new value.
- LineChart draws itself when it is scrolled into view, changes shape when `points` change, and shows the value nearest to the pointer. A point with a gap on both sides is a full dot. The drawing is now a client component; the table stays in the HTML of the server.
- Table has no outline and KanbanBoard has grey columns. DenseList and ArtifactList have no line under the last row.
- Workflow is a grey block with its nodes raised on it. Code in ToolCall and ResponseRenderer is on a grey fill. ToolCall has its own arrow and opens over its height, at once in a browser that cannot.
- `ParticleCanvas` has a new prop `shape`: twelve figures, or a function that says where each dot goes. With a shape, `state` shows what a voice agent is doing (`idle`, `listening`, `thinking`, `speaking`) and `spread` drives the dots apart. `paused` stops the dots, with a `mode` too. The five modes move as before; their dots now take `--os-accent`.
- The parts of UsageMeter stay shades of the text colour, whatever the accent is.
