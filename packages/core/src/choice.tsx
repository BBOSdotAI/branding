// What Checkbox, Radio and Switch share: the label around a native input.
import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { classNames } from './class-names.ts'
import type { FieldProps } from './field/field.tsx'
import { color, motion, size, type } from './theme/tokens.stylex.ts'

const forced = '@media (forced-colors: active)'
const reduced = '@media (prefers-reduced-motion: reduce)'
const more = '@media (prefers-contrast: more)'
// A radio is :indeterminate while no radio of its name is chosen, so only the checkbox asks for that.
const ticked = ':is(:checked, :indeterminate)'
const tickedNow = ':not(:disabled):is(:checked, :indeterminate)'
const FAST = motion['--os-duration-fast']
const BASE = motion['--os-duration-base']
const MORPH = motion['--os-duration-morph']
const EASE = motion['--os-ease']
const OUT = motion['--os-ease-out']
const LOCKED = color['--os-border-strong']
const HOVER = `color-mix(in srgb, ${color['--os-mark']}, ${color['--os-text']} 14%)`
// The accent closes in from the edge.
const EMPTY = `inset 0 0 0 0px ${color['--os-accent']}`
const INSET = `max(0px, 3px - ${size['--os-stroke']})`

const styles = stylex.create({
  label: {
    boxSizing: 'border-box',
    display: { default: 'inline-flex', '[hidden]': 'none' },
    alignItems: 'center',
    gap: size['--os-space-2'],
    minHeight: { default: size['--os-control'], '@media (pointer: coarse)': `max(${size['--os-control']}, ${size['--os-touch']})` },
    margin: 0,
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-ui'],
    fontVariantNumeric: 'tabular-nums',
    fontWeight: 400,
    lineHeight: 1.5,
    cursor: { default: 'pointer', ':has(:disabled)': 'not-allowed' },
  },
  input: {
    appearance: 'none',
    boxSizing: 'border-box',
    position: 'relative',
    flex: 'none', // or a long text squeezes the box
    margin: 0,
    borderStyle: 'solid',
    borderColor: 'transparent',
    color: 'inherit',
    fontFamily: 'inherit',
    fontSize: 'inherit',
    fontVariantNumeric: 'inherit',
    fontWeight: 'inherit',
    lineHeight: 'inherit',
    cursor: { default: null, ':disabled': 'not-allowed' },
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-ring']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
    printColorAdjust: 'exact', // paper drops the fills, and here a fill is the state
    '::before': { boxSizing: 'border-box', position: 'absolute' },
    '::after': { boxSizing: 'border-box', position: 'absolute' },
  },
  // Checkbox and Radio. Forced colours drop the fills, so there the box of the system comes back.
  box: {
    appearance: { default: 'none', [forced]: 'auto' },
    width: '18px',
    height: '18px',
    borderWidth: 0,
    // Not :checked or :hover alone, here and below: in StyleX they beat :disabled.
    backgroundColor: { default: color['--os-mark'], ':not(:disabled, :checked):hover': HOVER, ':disabled': color['--os-field'], [more]: { default: LOCKED, ':disabled': color['--os-field'] } },
    scale: { default: 'none', ':not(:disabled):active': { default: '0.88', [reduced]: 'none' } },
    transitionProperty: 'background-color, box-shadow, scale',
    transitionDuration: { default: `${FAST}, ${BASE}, ${BASE}`, [reduced]: '0s' },
    transitionTimingFunction: `${EASE}, ${OUT}, ${OUT}`,
  },
  // The mark is two strokes: a tick, which turns flat when only a part is chosen.
  checkbox: {
    borderRadius: '6px',
    boxShadow: { default: EMPTY, [tickedNow]: `inset 0 0 0 10px ${color['--os-accent']}` },
    '::before': {
      content: { default: '""', [forced]: 'none' },
      left: 0,
      top: '-1px',
      width: '5.4px',
      height: '2px',
      borderRadius: '2px',
      backgroundColor: { default: color['--os-on-accent'], ':disabled': LOCKED },
      transformOrigin: '0 50%',
      translate: { default: '4.5px 9.3px', ':indeterminate': '4.5px 9px' },
      rotate: { default: '45deg', ':indeterminate': '0deg' },
      scale: { default: '0 1', [ticked]: '1 1' },
      transitionProperty: 'translate, rotate, scale',
      transitionDuration: { default: `${BASE}, ${BASE}, ${FAST}`, [reduced]: '0s' },
      transitionTimingFunction: OUT,
    },
    '::after': {
      content: { default: '""', [forced]: 'none' },
      left: 0,
      top: '-1px',
      width: '10px',
      height: '2px',
      borderRadius: '2px',
      backgroundColor: { default: color['--os-on-accent'], ':disabled': LOCKED },
      transformOrigin: '0 50%',
      translate: { default: '7.6px 12.7px', ':indeterminate': '5px 9px' },
      rotate: { default: '-49deg', ':indeterminate': '0deg' },
      scale: { default: '0 1', ':checked': '1 1', ':indeterminate': '0.86 1' },
      transitionProperty: 'translate, rotate, scale',
      transitionDuration: { default: `${BASE}, ${BASE}, ${FAST}`, [ticked]: BASE, [reduced]: '0s' },
      transitionDelay: { default: '0s', [ticked]: { default: `0s, 0s, calc(${FAST} * 0.6)`, [reduced]: '0s' } },
      transitionTimingFunction: OUT,
    },
  },
  // The dot is what the accent leaves open.
  radio: {
    borderRadius: '50%',
    boxShadow: {
      default: EMPTY,
      ':not(:disabled):checked': `inset 0 0 0 5.5px ${color['--os-accent']}`,
      ':disabled:checked': `inset 0 0 0 5.5px ${color['--os-surface-raised']}`,
    },
    backgroundColor: {
      default: color['--os-mark'],
      ':not(:disabled, :checked):hover': HOVER,
      ':not(:disabled):checked': color['--os-on-accent'],
      ':disabled': color['--os-field'],
      ':disabled:checked': LOCKED,
      [more]: { default: LOCKED, ':not(:disabled):checked': color['--os-on-accent'] },
    },
  },
  // Two discs on one track: a quick one in front and a slow one behind, which read as one drop that stretches.
  switch: {
    width: '40px',
    height: '24px',
    borderWidth: size['--os-stroke'], // forced colours drop the fill and draw this
    borderRadius: size['--os-radius-full'],
    backgroundColor: {
      default: color['--os-track'],
      ':not(:disabled):checked': color['--os-accent'],
      ':disabled': color['--os-surface-raised'],
      [more]: { default: LOCKED, ':not(:disabled):checked': color['--os-accent'], ':disabled': color['--os-surface-raised'] },
    },
    transitionProperty: 'background-color',
    transitionDuration: { default: BASE, [reduced]: '0s' },
    transitionTimingFunction: EASE,
    '::before': {
      content: '""',
      left: INSET,
      top: INSET,
      width: '18px',
      height: '18px',
      borderRadius: '50%',
      // Forced colours drop the fill of the track, so the thumb and its place show the state.
      backgroundColor: { default: color['--os-on-accent'], ':disabled': LOCKED, [forced]: 'CanvasText' },
      translate: { default: '0px', ':checked': '16px' },
      transitionProperty: 'translate',
      transitionDuration: { default: MORPH, [reduced]: '0s' },
      transitionTimingFunction: motion['--os-ease-morph'],
    },
    '::after': {
      content: '""',
      left: INSET,
      top: INSET,
      width: '18px',
      height: '18px',
      borderRadius: '50%',
      backgroundColor: { default: color['--os-on-accent'], ':disabled': LOCKED, [forced]: 'CanvasText' },
      // Held down, it leans towards the side it will go to.
      translate: { default: '0px', ':checked': '16px', ':not(:disabled, :checked):active': '4px', ':not(:disabled):checked:active': '12px' },
      transitionProperty: 'translate',
      transitionDuration: { default: `calc(${MORPH} * 0.7)`, [reduced]: '0s' },
      transitionTimingFunction: motion['--os-ease-morph'],
    },
  },
})

export type ChoiceProps = Omit<ComponentProps<'input'>, 'type' | 'children'> & Pick<FieldProps, 'label'>

export function Choice({ type: kind, label, className, style, hidden, ...props }: ChoiceProps & { type: 'checkbox' | 'radio' | 'switch' }) {
  return (
    <label className={classNames(stylex.props(styles.label).className, className)} style={style} hidden={hidden}>
      <input
        {...props}
        type={kind === 'switch' ? 'checkbox' : kind}
        role={kind === 'switch' ? 'switch' : props.role}
        className={stylex.props(styles.input, kind !== 'switch' && styles.box, styles[kind]).className}
      />
      {/* One flex item, so that markup in the label keeps its spaces. */}
      <span>{label}</span>
    </label>
  )
}
