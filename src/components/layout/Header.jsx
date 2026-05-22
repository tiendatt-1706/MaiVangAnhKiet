import { Menu, MessageCircle, Sprout, X } from 'lucide-react'
import { useState } from 'react'
import { siteInfo } from '../../data/siteInfo'
import { createZaloLink } from '../../utils/zaloLink'
import Button from '../ui/Button'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)
  const currentPath =
    typeof window === 'undefined'
      ? '/'
      : window.location.pathname.replace(/\/+$/, '') || '/'

  return (
    <header className="sticky top-0 z-40 border-b border-line/40 bg-cream/85 shadow-sm backdrop-blur-md">
      <div className="container-shell">
        <nav className="flex h-20 items-center justify-between" aria-label="Điều hướng chính">
          <a
            href="/"
            className="flex items-center gap-2 rounded-md text-wood focus-ring"
            onClick={closeMenu}
          >
            <Sprout className="h-7 w-7" aria-hidden="true" />
            <span className="font-display text-xl leading-none sm:text-2xl">
              {siteInfo.brandName}
            </span>
          </a>

          <div className="hidden items-center gap-6 lg:flex">
            {siteInfo.navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? currentPath === '/'
                  : currentPath === link.href

              return (
              <a
                key={link.href}
                href={link.href}
                className={[
                  'rounded-md py-2 text-sm font-semibold text-muted transition hover:text-wood focus-ring',
                  isActive ? 'border-b-2 border-wood text-wood' : '',
                ].join(' ')}
              >
                {link.label}
              </a>
            )})}
          </div>

          <div className="hidden lg:block">
            <Button
              as="a"
              href={createZaloLink(siteInfo.zalo, 'Tôi muốn được tư vấn chọn mai vàng Bình Định.')}
              target="_blank"
              rel="noreferrer"
              icon={MessageCircle}
              size="sm"
            >
              Tư vấn ngay
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-wood transition hover:bg-cream focus-ring lg:hidden"
            aria-label={isOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      {isOpen ? (
        <div className="border-t border-line/50 bg-cream lg:hidden">
          <div className="container-shell py-4">
            <div className="flex flex-col gap-2">
              {siteInfo.navLinks.map((link) => {
                const isActive =
                  link.href === '/'
                    ? currentPath === '/'
                    : currentPath === link.href

                return (
                <a
                  key={link.href}
                  href={link.href}
                  className={[
                    'rounded-lg px-3 py-3 text-sm font-semibold transition hover:bg-white hover:text-wood focus-ring',
                    isActive ? 'bg-white text-wood' : 'text-muted',
                  ].join(' ')}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              )})}
              <Button
                as="a"
                href={createZaloLink(siteInfo.zalo, 'Tôi muốn được tư vấn chọn mai vàng Bình Định.')}
                target="_blank"
                rel="noreferrer"
                icon={MessageCircle}
                className="mt-2 w-full"
              >
                Tư vấn ngay
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
