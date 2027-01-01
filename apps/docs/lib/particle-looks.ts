import type { ParticleShape, ParticleState } from '@88os/core'

export const SHAPES = ['sphere', 'ring', 'wave', 'galaxy', 'helix', 'cube', 'matrix', 'field', 'dither', 'orbital', 'radial', 'cluster'] as const satisfies ParticleShape[]
export type Shape = (typeof SHAPES)[number]
export const STATES: ParticleState[] = ['idle', 'listening', 'thinking', 'speaking']
