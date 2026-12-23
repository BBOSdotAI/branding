import { ParticleCanvas } from '@/components/88os/particle-canvas'
import { LinkButton } from '@/components/link-button'
import { GET_STARTED } from '@/lib/site'

export function Hero() {
  return (
    <section className="os-hero py-16 lg:min-h-[min(100svh-57px,760px)]">
      <ParticleCanvas mode="wave" />
      <p className="os-eyebrow">88OS Brand Kit</p>
      <h1>Intelligence in Motion</h1>
      <p className="os-muted">Token, component và luật thương hiệu trong một thư mục. Đưa cho người hay AI đều làm ra giao diện đúng 88OS.</p>
      <div className="os-row">
        <LinkButton href={GET_STARTED}>Get started</LinkButton>
        <LinkButton variant="outline" href="/components">Browse components</LinkButton>
      </div>
    </section>
  )
}
