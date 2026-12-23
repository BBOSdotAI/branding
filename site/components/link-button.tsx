import type { ComponentProps } from 'react'
import { buttonVariants } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

type Variant = { variant?: 'default' | 'outline' | 'ghost' }

const look = (variant: Variant['variant'], className?: string) => cn(buttonVariants({ variant, size: 'lg' }), 'px-4', className)

/** A link that looks like a button. Not <Button render={<Link />}>: that gives the link role="button". */
export function LinkButton({ variant, className, ...props }: ComponentProps<typeof Link> & Variant) {
  return <Link data-slot="button" className={look(variant, className)} {...props} />
}

/** The same for a file in /kit. <Link> would ask for it as a page first, and load it twice. */
export function FileLinkButton({ variant, className, ...props }: ComponentProps<'a'> & Variant) {
  return <a data-slot="button" className={look(variant, className)} {...props} />
}
