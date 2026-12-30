import { Logo, ParticleCanvas } from '@88os/core'
import './social-cover.css'

const english = {
  titleTop: 'Intelligence',
  titleBottom: 'in Motion',
  subtitle: 'People and AI agents in one flow of work.',
}

export type SocialCoverText = typeof english

/** 1080 × 1350 pixels, for a feed. Take the picture with a viewport of that size. */
export default function SocialCover({ text = english }: { text?: SocialCoverText }) {
  return (
    <main className="social-cover">
      <ParticleCanvas className="social-cover-dots" mode="attract" />
      <Logo />
      <h1>{text.titleTop}<br />{text.titleBottom}</h1>
      <p>{text.subtitle}</p>
    </main>
  )
}
