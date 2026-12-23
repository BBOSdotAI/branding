import type { Metadata } from 'next'
import { LinkButton } from '@/components/link-button'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-8">
      <div className="os-empty">
        <h1 className="text-(length:--os-size-h2)">Page not found</h1>
        <p>Địa chỉ này không có trang nào, hoặc trang đã đổi chỗ.</p>
        <LinkButton href="/">Go to home</LinkButton>
      </div>
    </div>
  )
}
