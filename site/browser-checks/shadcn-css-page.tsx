import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

/** A trigger or a close part of shadcn gives its button a data-slot of its own. */
const cancel = { 'data-slot': 'dialog-close' }

flushSync(() => createRoot(document.querySelector('main')!).render(
  <>
    <button className="os-btn" id="kit-button">Cancel</button>
    <Button id="outline" variant="outline">Cancel</Button>
    <Button id="in-dialog" variant="outline" {...cancel}>Cancel</Button>
    <a id="link" className={buttonVariants({ variant: 'outline' })} href="#top">Cancel</a>
    <Button id="open-menu" variant="outline" aria-expanded {...cancel}>Cancel</Button>
    <Button id="own-button" variant="outline" className="pl-8 dark:bg-transparent">Cancel</Button>
    <input className="os-input" id="kit-input" defaultValue="Text" />
    <Input id="input" defaultValue="Text" />
    <input className="os-input" id="kit-invalid" aria-invalid defaultValue="Text" />
    <Input id="invalid" aria-invalid defaultValue="Text" />
    <Input id="icon-left" className="pl-9" defaultValue="Text" />
    <Input id="icon-right" className="pr-10" defaultValue="Text" />
    <Input id="own-input" className="border-transparent px-1 dark:bg-transparent" defaultValue="Text" />
  </>,
))
