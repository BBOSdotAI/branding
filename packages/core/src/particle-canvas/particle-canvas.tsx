'use client'

import * as stylex from '@stylexjs/stylex'
import { useEffect, useImperativeHandle, useRef, type ComponentProps } from 'react'
import { classNames } from '../class-names.ts'
import { createParticleField, type ParticleField } from '../particle-field.ts'
import type { ParticleMode } from '../particle-modes.ts'
import { color, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  canvas: {
    boxSizing: 'border-box',
    display: { default: 'block', '[hidden]': 'none' },
    width: '100%',
    height: '200px',
    margin: 0,
    // The colour of the dots.
    color: color['--os-text'],
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
})

export type ParticleCanvasProps = Omit<ComponentProps<'canvas'>, 'children'> & {
  /** wave for a hero, attract for intake, disperse for growth, orbit for processing, sphere for waiting on agents. A new one morphs. */
  mode?: ParticleMode
  /** At most 2000; a small canvas draws fewer. */
  count?: number
}

/** The dot field of 88OS. One on a screen, never behind dense data. */
export function ParticleCanvas({ mode = 'wave', count = 900, className, ref, ...props }: ParticleCanvasProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const field = useRef<ParticleField>(null)
  useImperativeHandle(ref, () => canvas.current!, [])
  // A new mode goes to the running field below, so that it morphs; only a new count starts over.
  useEffect(() => {
    field.current = createParticleField(canvas.current!, mode, count)
    return () => field.current!.destroy()
  }, [count])
  useEffect(() => field.current!.setMode(mode), [mode])
  return <canvas aria-hidden="true" {...props} ref={canvas} className={classNames(stylex.props(styles.canvas).className, className)} />
}
