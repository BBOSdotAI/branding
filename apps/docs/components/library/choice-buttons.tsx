'use client'

import * as stylex from '@stylexjs/stylex'
import { type MouseEvent, useLayoutEffect, useRef, useState } from 'react'

const PAD = '4px'
const COARSE = '@media (pointer: coarse)'
const HIGH_CONTRAST = '@media (forced-colors: active)'

const styles = stylex.create({
  group: {
    position: 'relative',
    display: 'flex',
    width: 'fit-content',
    maxWidth: '100%',
    padding: PAD,
    borderRadius: 'var(--os-radius-control)',
    backgroundColor: 'var(--os-surface-raised)',
  },
  button: {
    position: 'relative', // above the thumb
    flexGrow: 1,
    minWidth: 0,
    minHeight: { default: `calc(var(--os-control) - 2 * ${PAD})`, [COARSE]: 'var(--os-touch)' },
    margin: 0,
    paddingBlock: 0,
    paddingInline: '12px',
    borderWidth: 'var(--os-stroke)',
    borderStyle: 'solid',
    borderColor: { default: 'transparent', [HIGH_CONTRAST]: { default: 'Canvas', '[aria-pressed="true"]': 'Highlight' } },
    borderRadius: 'var(--os-radius-control)',
    backgroundColor: 'transparent',
    color: { default: 'var(--os-muted)', ':hover': 'var(--os-text)', '[aria-pressed="true"]': 'var(--os-text)' },
    fontFamily: 'inherit',
    fontSize: 'var(--os-size-ui)',
    fontWeight: 500,
    lineHeight: 1.5,
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    transitionProperty: 'color',
    transitionDuration: { default: 'var(--os-duration-fast)', '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: 'var(--os-ease)',
  },
  // Until the script has measured the pressed button for the thumb.
  unmeasured: { backgroundColor: { default: 'transparent', '[aria-pressed="true"]': 'var(--os-selected)' } },
  thumb: {
    position: 'absolute',
    top: PAD,
    bottom: PAD,
    left: 0,
    borderRadius: 'var(--os-radius-control)',
    backgroundColor: 'var(--os-selected)',
    boxShadow: 'var(--os-shadow-card)',
    transitionProperty: 'transform, width',
    transitionDuration: { default: 'var(--os-duration-slow)', '@media (prefers-reduced-motion: reduce)': '0s' },
    transitionTimingFunction: 'var(--os-ease-out)',
  },
  still: { transitionProperty: 'none' },
  place: (left: number, width: number) => ({ width: `${width}px`, transform: `translateX(${left}px)` }),
})

type ChoiceButtonsProps<Value extends string> = {
  label: string
  options: { value: Value, label: string }[]
  value: Value
  onChange: (value: Value, press: MouseEvent<HTMLButtonElement>) => void
}

/** One choice of a few, as buttons in a row. A thumb slides to the pressed one. */
export function ChoiceButtons<Value extends string>({ label, options, value, onChange }: ChoiceButtonsProps<Value>) {
  const group = useRef<HTMLDivElement>(null)
  const [thumb, setThumb] = useState<{ left: number, width: number, slide: boolean }>()

  useLayoutEffect(() => {
    const place = (slide: boolean) => {
      const { offsetLeft: left, offsetWidth: width } = group.current!.querySelector<HTMLElement>('[aria-pressed=true]')!
      setThumb((now) => now?.left === left && now.width === width ? now : { left, width, slide: slide && !!now?.width })
    }
    place(true)
    // Another width, another language, or shown for the first time: it is there at once.
    const observer = new ResizeObserver(() => place(false))
    for (const element of [group.current!, ...group.current!.querySelectorAll('button')]) observer.observe(element)
    return () => observer.disconnect()
  }, [value])

  return (
    <div ref={group} role="group" aria-label={label} {...stylex.props(styles.group)}>
      {thumb && <span aria-hidden {...stylex.props(styles.thumb, styles.place(thumb.left, thumb.width), !thumb.slide && styles.still)} />}
      {options.map((option) => (
        <button key={option.value} type="button" aria-pressed={option.value === value} onClick={(event) => onChange(option.value, event)} {...stylex.props(styles.button, !thumb && styles.unmeasured)}>{option.label}</button>
      ))}
    </div>
  )
}
