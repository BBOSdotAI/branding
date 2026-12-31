// What Checkbox, Radio and Switch share: the label around a native input.
import * as stylex from '@stylexjs/stylex'
import type { ComponentProps } from 'react'
import { classNames } from './class-names.ts'
import type { FieldProps } from './field/field.tsx'
import { color, motion, size, type } from './theme/tokens.stylex.ts'

const forced = '@media (forced-colors: active)'
const reduced = '@media (prefers-reduced-motion: reduce)'
// A radio is :indeterminate while no radio of its name is chosen, so only the checkbox asks for that.
const ticked = ':is(:checked, :indeterminate)'
const tickedNow = ':not(:disabled):is(:checked, :indeterminate)'
const unticked = ':not(:disabled, :checked, :indeterminate):hover'
const FAST = motion['--os-duration-fast']
const EASE = motion['--os-ease']
const BOUNCE = motion['--os-ease-bounce']
// The outlines of two round strokes, 2px wide in a box of 14px.
const TICK = 'path("M3.71 6.69 5.67 8.66 10.27 3.72A1 1 0 0 1 11.73 5.08L6.43 10.78A1 1 0 0 1 4.99 10.81L2.29 8.11A1 1 0 0 1 3.71 6.69Z")'
const DASH = 'path("M4 6H10A1 1 0 0 1 10 8H4A1 1 0 0 1 4 6Z")'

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
    display: 'inline-flex',
    alignItems: 'center',
    flex: 'none', // or a long text squeezes the box
    margin: 0,
    borderWidth: size['--os-stroke'],
    borderStyle: 'solid',
    color: 'inherit',
    fontFamily: 'inherit',
    fontSize: 'inherit',
    fontVariantNumeric: 'inherit',
    fontWeight: 'inherit',
    lineHeight: 'inherit',
    cursor: { default: null, ':disabled': 'not-allowed' },
    outline: { default: null, ':focus-visible': `2px solid ${color['--os-accent']}` },
    outlineOffset: { default: null, ':focus-visible': '2px' },
    printColorAdjust: 'exact', // paper drops the fills, and here a fill is the state
    '::before': { boxSizing: 'border-box', flex: 'none' },
  },
  // Checkbox and Radio. Forced colours drop the fills too, so there the box of the system comes back.
  box: {
    appearance: { default: 'none', [forced]: 'auto' },
    justifyContent: 'center',
    width: '16px',
    height: '16px',
    scale: { default: 'none', ':not(:disabled):active': { default: '0.84', [reduced]: 'none' } },
    transitionProperty: 'background-color, border-color, scale',
    transitionDuration: { default: `${FAST}, ${FAST}, ${motion['--os-duration-slow']}`, [reduced]: '0s' },
    transitionTimingFunction: `${EASE}, ${EASE}, ${BOUNCE}`,
    '::before': { content: { default: '""', [forced]: 'none' } },
  },
  // Not :checked or :hover alone, here and below: in StyleX they beat :disabled.
  checkbox: {
    borderColor: { default: color['--os-border-strong'], [unticked]: color['--os-text'], [tickedNow]: color['--os-accent'], ':disabled': color['--os-border'] },
    borderRadius: '5px',
    backgroundColor: { default: color['--os-bg'], [tickedNow]: color['--os-accent'], ':disabled': color['--os-surface-raised'] },
    '::before': {
      width: '14px',
      height: '14px',
      color: { default: color['--os-on-accent'], ':disabled': color['--os-border-strong'] },
      clipPath: { default: TICK, ':indeterminate': DASH },
      // One colour as an image, for its size: drawn from the left when ticked, gone at once when not.
      backgroundImage: 'linear-gradient(currentColor, currentColor)',
      backgroundRepeat: 'no-repeat',
      backgroundSize: { default: '0% 100%', [ticked]: '100% 100%' },
      transitionProperty: 'background-size',
      transitionDuration: { default: '0s', [ticked]: { default: motion['--os-duration-base'], [reduced]: '0s' } },
      transitionTimingFunction: motion['--os-ease-out'],
    },
  },
  radio: {
    borderColor: { default: color['--os-border-strong'], ':not(:disabled, :checked):hover': color['--os-text'], ':not(:disabled):checked': color['--os-accent'], ':disabled': color['--os-border'] },
    borderRadius: '50%',
    backgroundColor: { default: color['--os-bg'], ':not(:disabled):checked': color['--os-accent'], ':disabled': color['--os-surface-raised'] },
    '::before': {
      width: '6px',
      height: '6px',
      borderRadius: '50%',
      backgroundColor: { default: color['--os-on-accent'], ':disabled': color['--os-border-strong'] },
      transform: { default: 'scale(0)', ':checked': 'none' },
      transitionProperty: 'transform',
      transitionDuration: { default: '0s', ':checked': { default: motion['--os-duration-slow'], [reduced]: '0s' } },
      transitionTimingFunction: BOUNCE,
    },
  },
  switch: {
    width: '40px',
    height: '24px',
    padding: `max(0px, 3px - ${size['--os-stroke']})`,
    borderColor: 'transparent', // forced colours drop the fill and draw this
    borderRadius: size['--os-radius-full'],
    backgroundColor: { default: color['--os-border-strong'], ':not(:disabled):checked': color['--os-accent'], ':disabled': color['--os-surface-raised'] },
    transitionProperty: 'background-color',
    transitionDuration: { default: FAST, [reduced]: '0s' },
    transitionTimingFunction: EASE,
    '::before': {
      content: '""',
      // Held down, the thumb gets longer towards the side it will go to.
      width: { default: '18px', ':not(:disabled):active': '23px' },
      height: '18px',
      borderRadius: '9px',
      // Forced colours drop the fill of the track, so the thumb and its place show the state.
      backgroundColor: {
        default: `light-dark(${color['--os-bg']}, ${color['--os-text']})`, // white in both themes
        ':not(:disabled):checked': { default: color['--os-on-accent'], [forced]: 'CanvasText' },
        ':disabled': color['--os-border-strong'],
        [forced]: 'CanvasText',
      },
      transform: { default: 'none', ':checked': 'translateX(16px)', ':not(:disabled):checked:active': 'translateX(11px)' },
      transitionProperty: 'transform, width, background-color',
      transitionDuration: { default: `${motion['--os-duration-slow']}, ${FAST}, ${FAST}`, [reduced]: '0s' },
      transitionTimingFunction: `${BOUNCE}, ${motion['--os-ease-out']}, ${EASE}`,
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
