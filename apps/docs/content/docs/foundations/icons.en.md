This section is temporary: the look is not final. The meanings stay, the drawings can change.

Icons are [Lucide](https://lucide.dev), one for each meaning. Import them from `lucide-react`, which you install beside the package:

```sh
npm install lucide-react
```

```tsx
import { Button } from '@88os/core'
import { Plus, X } from 'lucide-react'

<Button><Plus size={16} aria-hidden /> Create task</Button>
<Button iconOnly aria-label="Close"><X size={16} aria-hidden /></Button>
```

- An icon beside a word is decoration: hide it from screen readers with `aria-hidden`.
- A button with an icon alone needs a name: `iconOnly` makes `aria-label` required.
- For a meaning that is not in the table, any Lucide icon will do. Use one icon for one meaning in the whole product.
