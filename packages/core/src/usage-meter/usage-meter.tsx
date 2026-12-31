import * as stylex from '@stylexjs/stylex'
import { Fragment, type ComponentProps } from 'react'
import { cardStyles } from '../card-styles.ts'
import { classNames } from '../class-names.ts'
import { factsStyles } from '../facts-styles.ts'
import { color, motion, size, type } from '../theme/tokens.stylex.ts'

const forced = '@media (forced-colors: active)'
const shade = (percent: number) => `color-mix(in srgb, ${color['--os-text']} ${percent}%, ${color['--os-surface']})`

const styles = stylex.create({
  bar: {
    boxSizing: 'border-box',
    display: 'flex',
    height: '12px',
    borderWidth: { default: 0, [forced]: size['--os-stroke'] },
    borderStyle: 'solid',
    borderColor: 'CanvasText',
    borderRadius: size['--os-radius-full'],
    backgroundColor: color['--os-surface-raised'],
    overflow: 'hidden',
  },
  part: {
    boxSizing: 'border-box',
    flex: 'none',
    borderInlineEndWidth: '2px',
    borderInlineEndStyle: 'solid',
    borderInlineEndColor: { default: color['--os-surface'], [forced]: 'Canvas' },
    transitionProperty: 'width',
    transitionDuration: { default: motion['--os-duration-slow'], '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: motion['--os-ease-out'],
  },
  width: (percent: number) => ({ width: `${percent}%` }),
  term: { display: 'flex', alignItems: 'baseline', gap: size['--os-space-2'] },
  sample: { boxSizing: 'border-box', flex: 'none', width: '10px', height: '10px', borderRadius: '50%' },
  number: { textAlign: 'end' },
  over: { color: color['--os-danger'], fontWeight: 500 },
  used: { boxSizing: 'border-box', margin: 0, fontSize: type['--os-size-ui'] },
})

// Shades of the text colour and not of the accent, whose fourth shade would nearly vanish on the card.
const shades = stylex.create({
  first: { backgroundColor: { default: shade(100), [forced]: 'CanvasText' } },
  second: { backgroundColor: { default: shade(70), [forced]: 'GrayText' } },
  third: { backgroundColor: { default: shade(50), [forced]: 'CanvasText' } },
  fourth: { backgroundColor: { default: shade(35), [forced]: 'GrayText' } },
})
const SHADES = [shades.first, shades.second, shades.third, shades.fourth]

const LABELS = { tokens: 'tokens', left: 'Left', over: 'Over the limit by', cost: 'Cost', unknown: 'n/a' }

export type UsageMeterProps = Omit<ComponentProps<'article'>, 'children' | 'title'> & {
  /** What is used up: "Context of this chat". */
  title: string
  /** What used it, each label once. null when not known, never 0. */
  parts: { label: string; tokens: number | null }[]
  /** How many tokens fit. null when not known. */
  limit: number | null
  /** What it has cost so far, with the currency the server counts in: "USD". */
  cost?: { amount: number | null; currency: string }
  /** How numbers are written, the same on the server and in the browser. */
  locale?: string
  /** Replace the English words when the project has its own language. */
  labels?: Partial<typeof LABELS>
  titleAs?: 'h2' | 'h3'
}

function money({ amount, currency }: { amount: number; currency: string }, locale: string) {
  // One call of a model can cost less than a cent.
  return new Intl.NumberFormat(locale, { style: 'currency', currency, ...(amount < 1 && { maximumFractionDigits: 4 }) }).format(amount)
}

export function UsageMeter({ title, parts, limit, cost, locale = 'en', labels, titleAs: Heading = 'h3', className, ...props }: UsageMeterProps) {
  const text = { ...LABELS, ...labels }
  const count = (value: number | null) => (value === null ? text.unknown : value.toLocaleString(locale))
  // With one part unknown the sum is unknown too, and so is what is left.
  const used = parts.some(({ tokens }) => tokens === null) ? null : parts.reduce((sum, { tokens }) => sum + tokens!, 0)
  const left = used === null || limit === null ? null : limit - used
  const total = `${count(used)} / ${count(limit)} ${text.tokens}`
  const over = left !== null && left < 0
  return (
    <article {...props} className={classNames(stylex.props(cardStyles.card).className, className)}>
      <div {...stylex.props(cardStyles.between)}>
        <Heading {...stylex.props(cardStyles.heading)}>{title}</Heading>
        <p {...stylex.props(styles.used)}>{total}</p>
      </div>
      {left !== null && (
        <div role="meter" aria-label={title} aria-valuemin={0} aria-valuemax={limit!} aria-valuenow={Math.min(used!, limit!)} aria-valuetext={total} {...stylex.props(styles.bar)}>
          {parts.map(({ label, tokens }, index) => tokens! > 0 && (
            <span key={label} {...stylex.props(styles.part, SHADES[index % SHADES.length], styles.width(tokens! / Math.max(used!, limit!) * 100))} />
          ))}
        </div>
      )}
      <dl {...stylex.props(factsStyles.list)}>
        {parts.map(({ label, tokens }, index) => (
          <Fragment key={label}>
            <dt {...stylex.props(factsStyles.term, styles.term)}><span aria-hidden {...stylex.props(styles.sample, SHADES[index % SHADES.length])} />{label}</dt>
            <dd {...stylex.props(factsStyles.value, styles.number)}>{count(tokens)}</dd>
          </Fragment>
        ))}
        <dt {...stylex.props(factsStyles.term, over && styles.over)}>{over ? text.over : text.left}</dt>
        <dd {...stylex.props(factsStyles.value, styles.number, over && styles.over)}>{count(left === null ? null : Math.abs(left))}</dd>
        {cost && (
          <>
            <dt {...stylex.props(factsStyles.term)}>{text.cost}</dt>
            <dd {...stylex.props(factsStyles.value, styles.number)}>{cost.amount === null ? text.unknown : money({ ...cost, amount: cost.amount }, locale)}</dd>
          </>
        )}
      </dl>
    </article>
  )
}
