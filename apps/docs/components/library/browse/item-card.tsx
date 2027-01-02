import * as stylex from '@stylexjs/stylex'
import { type FocusEvent, memo, type MouseEvent, type PointerEvent, useRef, useState } from 'react'
import { ItemActions, onItself, useNote } from '@/components/library/browse/item-actions'
import { isLive, LazyPreview } from '@/components/library/browse/lazy-preview'
import { usePerform } from '@/components/library/browse/use-perform'
import { shared } from '@/components/shared-styles'
import { Link } from '@/i18n/navigation'
import type { CardItem } from '@/lib/library-cards'
import type { CardSize } from '@/lib/library-overview'
import { media } from '../../../lib/breakpoints.stylex.ts'

const REDUCED = '@media (prefers-reduced-motion: reduce)'
const NO_HOVER = '@media (hover: none)'
const HIGH_CONTRAST = '@media (forced-colors: active)'
/** The pointer is over the card, or the keyboard is in it. */
const ACTIVE = ':is(li:hover *, li:focus-within *)'

const styles = stylex.create({
  card: {
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gridTemplateRows: 'minmax(0, 1fr) auto',
    minWidth: 0,
    overflow: 'hidden',
    borderWidth: { default: 0, [HIGH_CONTRAST]: 'var(--os-stroke)' },
    borderStyle: 'solid',
    borderColor: 'CanvasText',
    borderRadius: 'var(--os-radius-lg)',
    backgroundColor: { default: 'var(--os-tile)', ':hover': 'color-mix(in srgb, var(--os-text) 2.5%, var(--os-tile))' },
    cursor: 'pointer',
    transitionProperty: 'background-color',
    transitionDuration: { default: 'var(--os-duration-fast)', [REDUCED]: '0s' },
  },
  wide: { gridColumn: { default: null, [media.tablet]: 'span 2' } },
  tall: { gridColumn: { default: null, [media.tablet]: 'span 2', [media.wide]: 'auto' }, gridRow: { default: null, [media.wide]: 'span 2' } },
  big: { gridColumn: { default: null, [media.tablet]: 'span 2' }, gridRow: { default: null, [media.tablet]: 'span 2' } },
  about: {
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) auto',
    alignItems: 'center',
    columnGap: '12px',
    minHeight: '64px',
    paddingTop: 'var(--os-space-2)',
    paddingBottom: '14px',
    paddingInlineStart: '18px',
    paddingInlineEnd: '12px',
    fontSize: 'var(--os-size-ui)',
  },
  name: { fontWeight: 500, textDecoration: { default: 'none', ':hover': 'underline' }, textUnderlineOffset: '3px' },
  text: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  note: {
    gridColumn: '2',
    gridRow: '1',
    justifySelf: 'end',
    paddingInlineEnd: '6px',
    fontSize: 'var(--os-size-small)',
    display: { default: null, [NO_HOVER]: 'none' },
    opacity: { default: 1, [ACTIVE]: 0 },
    translate: { default: 'none', [ACTIVE]: '-8px 0' },
    transitionProperty: 'opacity, translate',
    transitionDuration: { default: 'var(--os-duration-fast), var(--os-duration-slow)', [REDUCED]: '0s' },
    transitionTimingFunction: 'var(--os-ease-out)',
  },
  actions: {
    gridColumn: '2',
    gridRow: '1',
    justifySelf: 'end',
    opacity: { default: 0, [ACTIVE]: 1, [NO_HOVER]: 1 },
    translate: { default: '10px 0', [ACTIVE]: 'none', [NO_HOVER]: 'none' },
    transitionProperty: 'opacity, translate',
    transitionDuration: { default: 'var(--os-duration-fast), var(--os-duration-slow)', [REDUCED]: '0s' },
    transitionTimingFunction: 'var(--os-ease-out)',
  },
})

type ItemCardProps = { item: CardItem, size?: CardSize, onLook: (item: CardItem) => void }

/** An item with its component running in it. */
export const ItemCard = memo(function ItemCard({ item, size, onLook }: ItemCardProps) {
  const note = useNote()
  const preview = useRef<HTMLDivElement>(null)
  const [over, setOver] = useState(false)
  // A field that the person types in stays usable when the pointer goes elsewhere.
  const [focused, setFocused] = useState(false)
  const turn = usePerform(over && !focused, 'src' in item.preview ? undefined : item.slug, preview)

  const point = (event: PointerEvent) => setOver(event.type === 'pointerenter' && event.pointerType !== 'touch')
  const press = (event: MouseEvent) => {
    // The links of an example lead nowhere.
    if (preview.current!.contains(event.target as Node) && (event.target as Element).closest('a')) event.preventDefault()
    if (onItself(event)) onLook(item)
  }
  const focus = (event: FocusEvent) => setFocused(event.type === 'focus' && preview.current!.contains(event.target))

  return (
    <li data-item={item.id} onPointerEnter={point} onPointerLeave={point} onClick={press} onFocus={focus} onBlur={focus} {...stylex.props(styles.card, size && styles[size])}>
      <LazyPreview ref={preview} preview={item.preview} live={(over || focused) && isLive(item.preview)} turn={turn} />
      <div {...stylex.props(styles.about)}>
        <div>
          <Link href={item.href} lang={item.lang} {...stylex.props(styles.name)}>{item.name}</Link>
          <p lang={item.lang} {...stylex.props(shared.muted, styles.text)}>{item.description}</p>
        </div>
        <span {...stylex.props(shared.muted, styles.note)}>{note(item)}</span>
        <div {...stylex.props(styles.actions)}><ItemActions item={item} onLook={onLook} /></div>
      </div>
    </li>
  )
})
