import { useTranslations } from 'next-intl'
import { ParticleCanvas } from '@/components/88os/particle-canvas'
import { LinkButton } from '@/components/link-button'
import { GET_STARTED, SITE_NAME } from '@/lib/site'

export function Hero() {
  const t = useTranslations()
  return (
    <section className="os-hero py-16 lg:min-h-[min(100svh-57px,760px)]">
      <ParticleCanvas mode="wave" />
      <p className="os-eyebrow">{SITE_NAME}</p>
      <h1>Intelligence in Motion</h1>
      <p className="os-muted">{t('home.text')}</p>
      <div className="os-row">
        <LinkButton href={GET_STARTED}>{t('site.getStarted')}</LinkButton>
        <LinkButton variant="outline" href="/components">{t('home.browse')}</LinkButton>
      </div>
    </section>
  )
}
