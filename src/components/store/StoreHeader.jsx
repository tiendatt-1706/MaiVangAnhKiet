import { Heart, Menu, Search, ShoppingCart, UserRound, X } from 'lucide-react'
import { useState } from 'react'
import { siteInfo } from '../../data/siteInfo'

function getCurrentPath() {
  if (typeof window === 'undefined') return '/cuahang'

  return window.location.pathname.replace(/\/+$/, '') || '/'
}

export default function StoreHeader({ searchTerm, onSearchChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const currentPath = getCurrentPath()

  const renderNavLink = (link, isMobile = false) => {
    const isActive =
      link.href === '/' ? currentPath === '/' : currentPath === link.href

    return (
      <a
        key={link.href}
        href={link.href}
        className={
          isMobile
            ? [
                'rounded-lg px-3 py-3 text-sm font-semibold focus-ring',
                isActive ? 'bg-white text-wood' : 'text-muted',
              ].join(' ')
            : [
                'store-nav-link focus-ring',
                isActive ? 'store-nav-link-active' : '',
              ].join(' ')
        }
        onClick={() => setIsOpen(false)}
      >
        {link.label}
      </a>
    )
  }

  return (
    <header className="store-header">
      <div className="store-header-inner">
        <a href="/" className="store-brand focus-ring">
          {siteInfo.brandName}
        </a>

        <nav className="store-nav" aria-label="Điều hướng cửa hàng">
          {siteInfo.navLinks.map((link) => renderNavLink(link))}
        </nav>

        <div className="store-actions">
          <label className="store-search">
            <span className="sr-only">Tìm kiếm sản phẩm</span>
            <input
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
              className="store-search-input"
              placeholder="Tìm kiếm..."
            />
            <Search className="store-search-icon" aria-hidden="true" />
          </label>
          <button
            className="store-icon-button focus-ring"
            type="button"
            aria-label="Sản phẩm yêu thích"
          >
            <Heart className="h-5 w-5" aria-hidden="true" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-700" />
          </button>
          <button className="store-icon-button focus-ring" type="button" aria-label="Giỏ hàng">
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
          </button>
          <button className="store-icon-button focus-ring" type="button" aria-label="Tài khoản">
            <UserRound className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          className="store-menu-button h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-wood focus-ring"
          aria-label={isOpen ? 'Đóng menu cửa hàng' : 'Mở menu cửa hàng'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div className="store-mobile-search">
        <label className="store-search">
          <span className="sr-only">Tìm kiếm sản phẩm</span>
          <input
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            className="store-search-input"
            placeholder="Tìm kiếm..."
          />
          <Search className="store-search-icon" aria-hidden="true" />
        </label>
      </div>

      {isOpen ? (
        <div className="border-t border-line bg-cream px-4 pb-5 sm:px-6 lg:hidden">
          <div className="grid gap-2">
            {siteInfo.navLinks.map((link) => renderNavLink(link, true))}
          </div>
        </div>
      ) : null}
    </header>
  )
}
