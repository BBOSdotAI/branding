import * as stylex from '@stylexjs/stylex'
import { useTranslations } from 'next-intl'
import type { CardItem } from '@/lib/library-cards'
import { media } from '../../../lib/breakpoints.stylex.ts'

const HIGH_CONTRAST = '@media (forced-colors: active)'
const REDUCED = '@media (prefers-reduced-motion: reduce)'

const styles = stylex.create({
  // One line that scrolls on a phone, where the cards are what counts.
  chips: {
    display: 'flex',
    flexWrap: { default: 'nowrap', [media.tablet]: 'wrap' },
    gap: '6px',
    marginInline: { default: 'calc(-1 * var(--os-space-4))', [media.tablet]: 0 },
    paddingBlock: { default: 'var(--os-space-2)', [media.desktop]: 'var(--os-space-1)' },
    paddingInline: { default: 'var(--os-space-4)', [media.tablet]: 0 },
    overflowX: { default: 'auto', [media.tablet]: 'visible' },
    scrollbarWidth: 'none',
  },
  chip: {
    flex: 'none',
    minHeight: { default: '32px', '@media (pointer: coarse)': 'var(--os-touch)' },
    margin: 0,
    paddingBlock: 0,
    paddingInline: '14px',
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    // Forced colours take the fill away.
    borderColor: { default: 'transparent', [HIGH_CONTRAST]: { default: 'Canvas', '[aria-pressed="true"]': 'Highlight' } },
    borderRadius: 'var(--os-radius-full)',
    backgroundColor: { default: 'var(--os-field)', ':hover': 'var(--os-field-hover)', '[aria-pressed="true"]': 'var(--os-accent)' },
    color: { default: 'var(--os-muted)', ':hover': 'var(--os-text)', '[aria-pressed="true"]': 'var(--os-on-accent)' },
    fontFamily: 'inherit',
    fontSize: 'calc(var(--os-size-ui) - 1px)',
    fontWeight: 500,
    lineHeight: 1.5,
    cursor: 'pointer',
    scale: { default: null, ':active': { default: '0.95', [REDUCED]: null } },
    transitionProperty: 'background-color, color, scale',
    transitionDuration: { default: 'var(--os-duration-fast)', [REDUCED]: '0s' },
  },
})

type TopicChipsProps = { topics: CardItem['group'][], chosen: string[], onToggle: (topic: CardItem['group']) => void }

/** Any of these topics, several at a time. */
export function TopicChips({ topics, chosen, onToggle }: TopicChipsProps) {
  const t = useTranslations('library')
  return (
    <div role="group" aria-label={t('topic')} {...stylex.props(styles.chips)}>
      {topics.map((topic) => <button key={topic} type="button" aria-pressed={chosen.includes(topic)} onClick={() => onToggle(topic)} {...stylex.props(styles.chip)}>{t(`groups.${topic}`)}</button>)}
    </div>
  )
}
