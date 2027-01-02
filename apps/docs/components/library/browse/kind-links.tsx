import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import { type ComponentProps, useEffect } from 'react'
import { Link } from '@/i18n/navigation'
import type { CardItem } from '@/lib/library-cards'
import { useThumb } from '../../../../../packages/core/src/use-thumb.ts'

export type Kind = CardItem['kind']

/** The way to the page of a kind, or of all without one, with what is asked now. */
export type ToKind = { href: (kind?: Kind) => string, go: (kind?: Kind) => void }

type KindLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & { kind?: Kind, to: ToKind }

/** A link for the keyboard, a new tab and a page without the script. A plain press moves the cards. */
export function KindLink({ kind, to, ...props }: KindLinkProps) {
  return <Link {...props} href={to.href(kind)} scroll={false} onNavigate={(event) => { event.preventDefault(); to.go(kind) }} />
}

const PAD = '4px'
const FORCED = '@media (forced-colors: active)'

const styles = stylex.create({
  row: {
    position: 'relative',
    display: 'flex',
    width: 'fit-content',
    maxWidth: '100%',
    padding: PAD,
    overflowX: 'auto',
    scrollbarWidth: 'none',
    borderRadius: 'var(--os-radius-full)',
    backgroundColor: 'var(--os-surface-raised)',
  },
  // useThumb() says where it is.
  thumb: {
    position: 'absolute',
    top: PAD,
    bottom: PAD,
    left: 'var(--thumb-left, 0)',
    right: 'calc(100% - var(--thumb-left, 0px) - var(--thumb-width, 0px))',
    borderRadius: 'var(--os-radius-full)',
    backgroundColor: 'var(--os-selected)',
    boxShadow: 'var(--os-shadow-card)',
    opacity: 'var(--thumb-shown, 0)',
    pointerEvents: 'none',
    transitionProperty: 'left, right',
    transitionDuration: { default: 'calc(var(--os-duration-morph) * var(--thumb-left-pace, 0)), calc(var(--os-duration-morph) * var(--thumb-right-pace, 0))', '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: 'var(--os-ease-morph)',
  },
  link: {
    position: 'relative', // above the thumb
    display: 'inline-flex',
    flex: 'none',
    alignItems: 'center',
    gap: '6px',
    minHeight: { default: 'calc(var(--os-control) - 2px)', '@media (pointer: coarse)': 'var(--os-touch)' },
    paddingInline: '14px',
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: { default: 'transparent', [FORCED]: { default: 'Canvas', '[aria-current]': 'Highlight' } },
    borderRadius: 'var(--os-radius-full)',
    backgroundColor: { default: 'transparent', '[aria-current]': 'var(--thumb-item, var(--os-selected))' },
    color: { default: 'var(--os-muted)', ':hover': 'var(--os-text)', '[aria-current]': 'var(--os-text)' },
    fontSize: 'var(--os-size-ui)',
    fontWeight: 500,
    whiteSpace: 'nowrap',
    textDecoration: 'none',
    outlineOffset: '-2px',
    transitionProperty: 'color',
    transitionDuration: 'var(--os-duration-fast)',
  },
  // Between these widths the tools stand beside the kinds, and there is no room for the numbers.
  count: {
    display: { default: null, '@media (min-width: 1024px) and (max-width: 1239.98px)': 'none' },
    fontSize: 'var(--os-size-small)',
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 400,
  },
})

type KindLinksProps = { kinds: { kind?: Kind, count: number }[], current?: Kind, to: ToKind, onPoint: (kind?: Kind | 'all') => void }

export function KindLinks({ kinds, current, to, onPoint }: KindLinksProps) {
  const t = useTranslations('library')
  const row = useThumb(current)

  useEffect(() => {
    const link = row.current!.querySelector<HTMLElement>('[aria-current]')!
    row.current!.scrollTo({ left: link.offsetLeft - (row.current!.clientWidth - link.offsetWidth) / 2 })
  }, [current, row])

  return (
    <nav aria-label={t('browse.kind')} {...stylex.props(styles.row)} ref={row as never}>
      <span aria-hidden {...stylex.props(styles.thumb)} />
      {kinds.map(({ kind, count }) => (
        <KindLink
          key={kind ?? ''}
          kind={kind}
          to={to}
          aria-current={kind === current ? 'page' : undefined}
          data-chosen={kind === current ? '' : undefined}
          onPointerEnter={() => onPoint(kind ?? 'all')}
          onPointerLeave={() => onPoint()}
          onFocus={() => onPoint(kind ?? 'all')}
          onBlur={() => onPoint()}
          {...stylex.props(styles.link)}
        >
          {kind ? t(`kinds.${kind}.title`) : t('all')} <small {...stylex.props(styles.count)}>{count}</small>
        </KindLink>
      ))}
    </nav>
  )
}
