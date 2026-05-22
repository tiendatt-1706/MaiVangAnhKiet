import { ArrowUp, MessageCircle, Phone } from 'lucide-react'
import { siteInfo } from '../../data/siteInfo'
import { createZaloLink } from '../../utils/zaloLink'

export default function FloatingContactButtons() {
  const actions = [
    {
      label: 'Gọi điện',
      href: `tel:${siteInfo.phone}`,
      icon: Phone,
      className: 'bg-leaf text-white hover:bg-[#245635]',
    },
    {
      label: 'Nhắn Zalo',
      href: createZaloLink(siteInfo.zalo, 'Tôi muốn tư vấn mua mai vàng Bình Định.'),
      icon: MessageCircle,
      className: 'bg-wood text-white hover:bg-[#6a4f00]',
      external: true,
    },
  ]

  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:right-6">
      {actions.map((action) => {
        const Icon = action.icon
        return (
          <a
            key={action.label}
            href={action.href}
            target={action.external ? '_blank' : undefined}
            rel={action.external ? 'noreferrer' : undefined}
            className={[
              'group relative flex h-12 w-12 items-center justify-center rounded-full shadow-lift transition focus-ring',
              action.className,
            ].join(' ')}
            aria-label={action.label}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white opacity-0 shadow-soft transition group-hover:opacity-100 sm:block">
              {action.label}
            </span>
          </a>
        )
      })}
      <button
        type="button"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-wood shadow-lift transition hover:bg-cream focus-ring"
        aria-label="Cuộn lên đầu trang"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
        <span className="pointer-events-none absolute right-14 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white opacity-0 shadow-soft transition group-hover:opacity-100 sm:block">
          Lên đầu
        </span>
      </button>
    </div>
  )
}
