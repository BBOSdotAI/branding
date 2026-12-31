// A picture of each kind of the library, for the dots of ParticleCanvas. Dot i of n at time t, in seconds.
import type { ParticleShape } from '@88os/core'

type Point = { x: number, y: number, z: number }
type Flat = [x: number, y: number, z: number]
type Picture = (i: number, n: number, t: number) => Flat

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
const ease = (k: number) => k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2

/** The place at "along", from 0 to 1, on the edge of a box with round corners. */
function edge(along: number, width: number, height: number, radius: number): [number, number] {
  const [a, b, corner] = [width - 2 * radius, height - 2 * radius, (Math.PI * radius) / 2]
  let left = along * (2 * a + 2 * b + 4 * corner)
  const legs: [number, (d: number) => [number, number]][] = [
    [a, (d) => [-a / 2 + d, -height / 2]],
    [corner, (d) => [a / 2 + radius * Math.sin(d / radius), -b / 2 - radius * Math.cos(d / radius)]],
    [b, (d) => [width / 2, -b / 2 + d]],
    [corner, (d) => [a / 2 + radius * Math.cos(d / radius), b / 2 + radius * Math.sin(d / radius)]],
    [a, (d) => [a / 2 - d, height / 2]],
    [corner, (d) => [-a / 2 - radius * Math.sin(d / radius), b / 2 + radius * Math.cos(d / radius)]],
    [b, (d) => [-width / 2, b / 2 - d]],
    [corner, (d) => [-a / 2 - radius * Math.cos(d / radius), -b / 2 - radius * Math.sin(d / radius)]],
  ]
  for (const [length, point] of legs) {
    if (left <= length) return point(left)
    left -= length
  }
  return [-a / 2, -height / 2]
}

// Even spacing: dots at random would clump.
function disc(along: number, i: number, x: number, y: number, radius: number): [number, number] {
  const [angle, distance] = [i * GOLDEN_ANGLE, Math.sqrt(along) * radius]
  return [x + Math.cos(angle) * distance, y + Math.sin(angle) * distance]
}
function box(i: number, count: number, x: number, y: number, width: number, height: number): [number, number] {
  const across = Math.max(1, Math.round(Math.sqrt((count * width) / height)))
  const down = Math.max(1, Math.floor(count / across))
  return [x + (((i % across) + 0.5) / across) * width, y + ((Math.min(down - 1, Math.floor(i / across)) + 0.5) / down) * height]
}

/** Splits the dots into groups: the group, the place in it from 0 to 1, the number in it and its size. */
function split(i: number, n: number, shares: number[]): [number, number, number, number] {
  let from = 0
  for (const [group, share] of shares.entries()) {
    const size = Math.max(1, Math.round(share * n))
    if (i < from + size || group === shares.length - 1) return [group, Math.min(1, (i - from) / size), i - from, size]
    from += size
  }
  return [0, 0, 0, 1]
}

/** A switch that turns on and off. */
const toggle: Picture = (i, n, t) => {
  const phase = t % 5
  const on = phase < 2.5 ? ease(Math.min(1, phase / 0.7)) : 1 - ease(Math.min(1, (phase - 2.5) / 0.7))
  const [group, along, at] = split(i, n, [0.17, 0.15, 0.68])
  if (group === 0) return [...edge(along, 1.76, 1, 0.499), 0.3]
  if (group === 1) return [...edge(along, 1.66, 0.9, 0.449), on - 0.2]
  return [...disc(along, at, -0.38 + 0.76 * on, 0, 0.35), 0.8]
}

/** Bars that keep changing. The dots that a low bar does not need wait at its top. */
const bars: Picture = (i, n, t) => {
  const [group, along, at] = split(i, n, [0.17, 0.04, 0.79])
  if (group === 0) return [...edge(along, 1.76, 1.44, 0.17), 0.2]
  if (group === 1) return [-0.68 + along * 1.36, 0.56, 0.2]
  const [bar, dot] = [at % 5, Math.floor(at / 5)]
  const high = 0.26 + 0.3 * (1 + Math.sin(t * 1.1 + bar * 1.35)) + bar * 0.04
  return [-0.665 + bar * 0.28 + (dot % 8) * 0.029, 0.5 - Math.min(high, Math.floor(dot / 8) * 0.029), 0.8]
}

/** A window with a side column, three cards and a table that grows. */
const screen: Picture = (i, n, t) => {
  const [group, along, at, size] = split(i, n, [0.17, 0.055, 0.036, 0.034, 0.09, 0.22, 0.395])
  if (group === 0) return [...edge(along, 1.86, 1.36, 0.13), 0.2]
  if (group === 1) return [-0.93 + along * 1.86, -0.45, 0.2]
  if (group === 2) return [...disc((Math.floor(at / 3) * 3) / size, Math.floor(at / 3), -0.79 + (at % 3) * 0.11, -0.565, 0.036), 0.8]
  if (group === 3) return [-0.42, -0.45 + along * 1.13, 0.2]
  if (group === 4) return [...box(Math.floor(at / 4), size / 4, -0.8, -0.3 + (at % 4) * 0.17, [0.24, 0.28, 0.2, 0.26][at % 4], 0.06), 0.4]
  if (group === 5) return [...box(Math.floor(at / 3), size / 3, -0.29 + (at % 3) * 0.38, -0.31, 0.32, 0.28), 0.6]
  const wide = 0.45 + 0.6 * ease((1 + Math.sin(t * 0.9)) / 2)
  return [-0.275 + Math.min((at % 40) * 0.0275, wide), 0.115 + Math.min(15, Math.max(0, Math.floor(size / 40) - 1), Math.floor(at / 40)) * 0.0275, 0.8]
}

/** The sun goes over two hills. */
const landscape: Picture = (i, n, t) => {
  const [group, along, at] = split(i, n, [0.17, 0.13, 0.27, 0.43])
  if (group === 0) return [...edge(along, 1.7, 1.42, 0.15), 0.2]
  if (group === 1) return [...disc(along, at, 0.4 * Math.sin(t * 0.5), -0.3 - 0.1 * Math.cos(t), 0.17), 0.9]
  const back = group === 2
  const across = back ? 31 : 44
  const pitch = 1.5 / (across - 1)
  const x = -0.75 + (at % across) * pitch
  const top = back ? 0.02 + Math.abs(x - 0.32) * 0.6 : 0.16 + Math.abs(x + 0.28) * 0.62
  return [x, Math.min(0.64, Math.max(top, 0.64 - Math.floor(at / across) * pitch)), back ? -0.1 : 0.7]
}

/** The picture turns a little from side to side. */
const swing = (picture: Picture) => (i: number, n: number, t: number): Point => {
  const [x, y, z] = picture(i, n, t)
  const angle = 0.3 * Math.sin(t * 0.55)
  const turned = x * Math.cos(angle) + z * 0.3 * Math.sin(angle)
  return { x: turned, y: y + turned * 0.05 * Math.sin(t * 0.4), z: z + (z * 0.3 * Math.cos(angle) - x * Math.sin(angle)) * 0.4 }
}

export const KIND_SHAPES: Record<string, ParticleShape> = {
  primitive: swing(toggle),
  component: swing(bars),
  screen: swing(screen),
  illustration: swing(landscape),
  motion: 'galaxy',
}
