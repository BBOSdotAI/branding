'use client'

import { Dialog } from '@base-ui/react/dialog'
import { Button } from '@88os/core'
import * as stylex from '@stylexjs/stylex'
import { X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { type KeyboardEvent, useCallback, useRef, useState } from 'react'
import { openerOf, placeOf, shutInto, useStillPage } from '@/components/library/browse/quick-motion'
import { QuickSide } from '@/components/library/browse/quick-side'
import { QuickStage } from '@/components/library/browse/quick-stage'
import { quickStyles as styles } from '@/components/library/browse/quick-styles'
import { useQuickDetails } from '@/components/library/browse/use-quick-details'
import { PlaygroundControls } from '@/components/library/playground-controls'
import type { CardItem } from '@/lib/library-cards'
import { playgroundCode, type Value } from '@/lib/playground-code'

type QuickLookProps = {
  /** The open one. */
  item?: CardItem
  /** What is on the page, in its order: for the item before and the one after. */
  items: CardItem[]
  onChange: (item?: CardItem) => void
}

/** The arrows belong to what the reader uses on the stage, and to a field. */
const OWN_ARROWS = '[data-quick-stage] *, select, textarea, input:not([type=checkbox])'

/** An item opens out of its card, to try and to take, without leaving the list. */
export function QuickLook({ item: open, items, onChange }: QuickLookProps) {
  const t = useTranslations('library')
  const popup = useRef<HTMLDivElement>(null)
  // Stays while it closes.
  const [item, setItem] = useState(open)
  const [way, setWay] = useState(0)
  const [arrived, setArrived] = useState(false)
  const [chosen, setChosen] = useState<{ id: string, values: Record<string, Value> }>()
  const details = useQuickDetails(!!open)
  useStillPage(!!open)
  if (open && open !== item) setItem(open)

  const id = open?.id
  const grow = useCallback((element: HTMLDivElement | null) => {
    popup.current = element
    if (element && id) shutInto(element, placeOf(id))
  }, [!!id]) // only where it opens: later the page has moved on with the reader

  if (!item) return null

  const detail = details?.[item.id]
  const playground = detail?.playground
  const values = chosen?.id === item.id ? chosen.values : Object.fromEntries(playground?.controls.map(({ name, initial }) => [name, initial]) ?? [])
  const first = 'example' in item.preview ? item.preview.example : undefined
  const use = first && (details === null ? null : playground ? playgroundCode(playground, values) : detail?.code ?? '')
  const at = items.findIndex(({ id }) => id === item.id)

  function close() {
    if (popup.current) shutInto(popup.current, placeOf(item!.id))
    setChosen(undefined)
    onChange(undefined)
  }

  function go(way: 1 | -1) {
    const next = items[(at + way + items.length) % items.length]
    setWay(way)
    onChange(next)
    placeOf(next.id)?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }

  function onKeyDown(event: KeyboardEvent) {
    const way = ({ ArrowRight: 1, ArrowLeft: -1 } as const)[event.key as 'ArrowRight']
    const target = event.target as Element
    // What a dialog or a menu on the stage has opened is not in the popup, but its keys come here too.
    if (!way || items.length < 2 || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || !popup.current?.contains(target) || target.closest(OWN_ARROWS)) return
    event.preventDefault()
    go(way)
  }

  return (
    // Not modal={true}: that fixes the page in place, and closing could not go back to a card further down.
    <Dialog.Root
      modal="trap-focus"
      open={!!open}
      onOpenChange={(open) => { if (!open) close() }}
      onOpenChangeComplete={(open) => { setArrived(open); if (!open) setWay(0) }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop {...stylex.props(styles.backdrop)} />
        <Dialog.Popup
          render={<div ref={grow} />}
          initialFocus={popup}
          finalFocus={() => openerOf(item.id)}
          onKeyDown={onKeyDown}
          {...stylex.props(styles.popup)}
        >
          <div {...stylex.props(styles.body)}>
            <div {...stylex.props(styles.show)}>
              <QuickStage key={item.id} item={item} example={details === null ? first : details && (playground ? 'playground' : first)} values={values} arrived={arrived} way={way} label={`${t('page.preview')}: ${item.name}`} />
              {playground && <div {...stylex.props(styles.knobs)}><PlaygroundControls controls={playground.controls} values={values} onChange={(name, value) => setChosen({ id: item.id, values: { ...values, [name]: value } })} /></div>}
            </div>
            <QuickSide item={item} description={detail?.description ?? item.description} use={use} now={at + 1} all={items.length} way={way} onGo={go} />
          </div>
          <Dialog.Close render={<Button variant="ghost" iconOnly aria-label={t('quick.close')} />} {...stylex.props(styles.close)}><X size={16} aria-hidden /></Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
