The components bring a part of the work, and the page around them is yours.

## What the components bring

- The keyboard: a dialog keeps the focus inside and gives it back, tabs move with the arrow keys, and the command palette can be used without a mouse.
- Names and descriptions: a field links its label, its help and its error.
- Announcements: a toast, a decision and an error are read without moving the focus.
- Touch: a control is at least `--os-touch` high on a touch screen.
- Motion: transitions stop when the person asks for less motion.
- Contrast: every pair of text and surface is tested in both themes.

The page of each item in the Library lists its notes.

## What to test

<!-- include: design accessibility -->

## How this site is tested

Every page is opened in Chrome and tested with axe for the rules of WCAG A and AA, on a wide screen. Every page is also opened at 320px, where it may not scroll sideways. The components are tested in the same way, in both themes and in a third one that is far from the default.

A test like this finds only a part of the problems. These have not been done yet: a real screen reader, Safari, Firefox and a real phone. If you find a problem, [open an issue](https://github.com/BBOSdotAI/branding/issues).
