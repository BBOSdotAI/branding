'use client'

import { useLayoutEffect } from 'react'

/** Keeps the Mini App preview from loading Telegram's script. A layout effect: it runs before the screen looks for Telegram. */
export function TelegramStandIn() {
  useLayoutEffect(() => {
    (window as { Telegram?: object }).Telegram ??= { WebApp: { ready() {}, expand() {}, isVersionAtLeast: () => false } }
  }, [])
  return null
}
