'use client'

import { createContext, type ReactNode, useContext, useState } from 'react'

const Paused = createContext<[boolean, (paused: boolean) => void]>([false, () => {}])

/** One button stops the particles of the whole page. */
export const usePaused = () => useContext(Paused)

export function MotionPause({ children }: { children: ReactNode }) {
  return <Paused value={useState(false)}>{children}</Paused>
}
