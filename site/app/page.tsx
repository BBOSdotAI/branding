import type { Metadata } from 'next'
import { EntryCards } from '@/components/landing/entry-cards'
import { Hero } from '@/components/landing/hero'
import { LiveSamples } from '@/components/landing/live-samples'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function LandingPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
      <Hero />
      <LiveSamples />
      <EntryCards />
    </div>
  )
}
