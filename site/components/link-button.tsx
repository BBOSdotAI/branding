import Link from 'next/link'
import type { ComponentProps } from 'react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type LinkButtonProps = ComponentProps<typeof Link> & { variant?: 'default' | 'outline' | 'ghost' }

/** A link that looks like a button. Not <Button render={<Link />}>: that gives the link role="button". */
export function LinkButton({ variant = 'default', className, ...props }: LinkButtonProps) {
  return <Link data-slot="button" className={cn(buttonVariants({ variant, size: 'lg' }), 'px-4', className)} {...props} />
}
