import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/** font-size sets the size and color the colour. For a link use the class: <Link className="os-logo" href="/">88OS</Link>. */
export function BrandLogo({ markOnly = false, className, ...props }: Omit<ComponentProps<'span'>, 'children'> & { markOnly?: boolean }) {
  return (
    <span className={cn('os-logo', className)} {...props}>
      {markOnly ? <span className="os-visually-hidden">88OS</span> : '88OS'}
    </span>
  )
}
