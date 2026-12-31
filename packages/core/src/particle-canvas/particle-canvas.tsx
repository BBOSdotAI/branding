'use client'

import * as stylex from '@stylexjs/stylex'
import { useEffect, useImperativeHandle, useRef, type ComponentProps } from 'react'
import { classNames } from '../class-names.ts'
import { createParticleField, type ParticleField } from '../particle-field.ts'
import type { ParticleMode } from '../particle-modes.ts'
import type { ParticleShape, ParticleState } from '../particle-shapes.ts'
import { createParticleSprings, type ParticleSprings } from '../particle-springs.ts'
import { color, type } from '../theme/tokens.stylex.ts'

const styles = stylex.create({
  canvas: {
    boxSizing: 'border-box',
    display: { default: 'block', '[hidden]': 'none' },
    width: '100%',
    height: '200px',
    margin: 0,
    // The colour of the dots, and of the strongest ones of a shape: there is no border, and forced colours change both.
    color: color['--os-accent'],
    borderWidth: 0,
    borderColor: `color-mix(in srgb, ${color['--os-accent']} 60%, ${color['--os-text']})`,
    fontFamily: type['--os-font-sans'],
    fontSize: type['--os-size-body'],
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1.5,
  },
})

export type ParticleCanvasProps = Omit<ComponentProps<'canvas'>, 'children'> & {
  /** wave for a hero, attract for intake, disperse for growth, orbit for processing, sphere for waiting on agents. A new one morphs. */
  mode?: ParticleMode
  /** A figure in place of the mode, or the place of each dot. Keep a function of your own outside the component. */
  shape?: ParticleShape
  /** What a voice agent is doing. Needs a shape. */
  state?: ParticleState
  /** From 0 to 1: the dots drift apart and fade. Needs a shape. */
  spread?: number
  /** Stops the dots where they are. Give people a button for it when the canvas moves for more than five seconds. */
  paused?: boolean
  /** 900 and at most 2000 for a mode, 3400 and at most 5000 for a shape. A small canvas draws fewer. */
  count?: number
}

/** The dot field of 88OS. One on a screen, never behind dense data. */
export function ParticleCanvas({ mode = 'wave', shape, state = 'idle', spread = 0, paused = false, count = shape ? 3400 : 900, className, ref, ...props }: ParticleCanvasProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const field = useRef<ParticleField>(null)
  const springs = useRef<ParticleSprings>(null)
  const shaped = !!shape
  useImperativeHandle(ref, () => canvas.current!, [])
  // A new look goes to the running dots below, so that they move over; only a new count or the other kind starts over.
  useEffect(() => {
    const dots = shape
      ? springs.current = createParticleSprings(canvas.current!, { shape, state, spread }, count)
      : field.current = createParticleField(canvas.current!, mode, count)
    return () => {
      dots.destroy()
      springs.current = field.current = null
    }
  }, [count, shaped])
  useEffect(() => field.current?.setMode(mode), [mode])
  useEffect(() => { if (shape) springs.current!.setLook({ shape, state, spread }) }, [shape, state, spread])
  useEffect(() => (springs.current ?? field.current)!.pause(paused), [paused, count, shaped])
  return <canvas aria-hidden="true" {...props} ref={canvas} className={classNames(stylex.props(styles.canvas).className, className)} />
}
