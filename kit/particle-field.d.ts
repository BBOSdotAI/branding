export type ParticleMode = 'wave' | 'attract' | 'disperse' | 'orbit' | 'sphere'

export interface ParticleField {
  setMode(mode: ParticleMode): void
  destroy(): void
}

export declare const PARTICLE_MODES: ParticleMode[]
export function particlePosition(mode: ParticleMode, i: number, n: number, t: number, w: number, h: number): { x: number; y: number; radius: number; alpha: number }
export function createParticleField(canvas: HTMLCanvasElement, options?: { mode?: ParticleMode; count?: number }): ParticleField
export function initParticleFields(root?: ParentNode): () => void
