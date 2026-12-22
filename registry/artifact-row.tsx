import type { ComponentProps, ElementType, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type ArtifactRowProps = Omit<ComponentProps<'a'>, 'children'> & {
  name: string
  /** The agent or person who made this version. */
  author: string
  version: string | number
  href: string
  /** The router's link, such as Link from next/link. */
  as?: ElementType
  /** <FileText className="os-icon" aria-hidden /> */
  icon?: ReactNode
  /** Replace the English words when the project has its own language. */
  versionLabel?: string
  openLabel?: string
}

/** Put rows in <ul className="os-list">. The whole row is one link. */
export function ArtifactRow({ name, author, version, as: Tag = 'a', icon, versionLabel = 'Version', openLabel = 'Open', className, ...props }: ArtifactRowProps) {
  return (
    <li>
      <Tag className={cn('os-artifact', className)} {...props}>
        {icon}
        <span>{name} <small>{`${author} · ${versionLabel} ${version}`}</small></span>
        <span className="os-muted">{openLabel}</span>
      </Tag>
    </li>
  )
}
