import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { SECTIONS } from '@/lib/site'

export function EntryCards() {
  return (
    <section className="grid gap-8 py-16">
      <h2>Start where you are</h2>
      <ul className="grid list-none gap-4 p-0 md:grid-cols-3">
        {SECTIONS.map(({ href, title, description }) => (
          <li key={href} className="grid">
            <Link className="os-card gap-4 p-6 no-underline transition-[border-color] duration-(--os-duration-fast) ease-(--os-ease) hover:border-os-border-strong" href={href}>
              <h3 className="flex items-center justify-between">{title}<ArrowRight className="os-icon" aria-hidden /></h3>
              <p className="os-muted os-text-ui">{description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
