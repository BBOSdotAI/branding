'use client'

import { createContext } from 'react'
import type { ButtonSize } from './button-styles.ts'

/** Set by ButtonGroup: a Button in it is a part of one button. Dialog and Popover set it back to null, as React passes it on into them. */
export const ButtonGroupContext = createContext<{ size: ButtonSize } | null>(null)
