import { MapPin, Phone, Sprout } from 'lucide-react'
import { siteInfo } from '../../data/siteInfo'
import { createZaloLink } from '../../utils/zaloLink'

const footerNav = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Cửa hàng', href: '/cuahang' },
  { label: 'Quy trình mua', href: '/quy-trinh-mua-hang' },
  { label: 'Liên hệ', href: '/#contact' },
]

const policies = [
  'Chính sách bảo hành',
  'Hướng dẫn chăm sóc',
  'Vận chuyển hỏa tốc',
  'Hỗ trợ sau mua',
]

export default function StoreFooter() {
  return (
    <footer className="bg-[#333025] text-[#f7f0df]/75">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-7 py-16 md:grid-cols-2 lg:grid-cols-[1.6fr_0.8fr_0.9fr_1.2fr] lg:px-12 lg:py-20">
        <div>
          <a
            href="/"
            className="inline-flex items-center gap-3 rounded-md text-[#ffdea0] focus-ring"
          >
            <Sprout className="h-7 w-7" aria-hidden="true" />
            <span className="font-display text-3xl font-bold leading-tight sm:text-4xl">
              {siteInfo.brandName}
            </span>
          </a>
          <p className="mt-6 max-w-md text-base leading-8">
            Nghệ thuật bonsai cao cấp từ làng nghề truyền thống. Chuyên bán mai vàng Bình Định, mai Tết Bình Định tuyển chọn.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-normal text-[#ffdea0]">
            Điều hướng
          </h3>
          <ul className="mt-5 space-y-3.5">
            {footerNav.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="rounded transition hover:text-[#ffdea0] focus-ring">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-normal text-[#ffdea0]">
            Chính sách
          </h3>
          <ul className="mt-5 space-y-3.5">
            {policies.map((policy) => (
              <li key={policy}>{policy}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-normal text-[#ffdea0]">
            Liên hệ
          </h3>
          <ul className="mt-5 space-y-4">
            <li className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={`tel:${siteInfo.phone}`} className="rounded transition hover:text-[#ffdea0] focus-ring">
                {siteInfo.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{siteInfo.address}</span>
            </li>
            <li>
              <a
                href={createZaloLink(siteInfo.zalo)}
                target="_blank"
                rel="noreferrer"
                className="rounded transition hover:text-[#ffdea0] focus-ring"
              >
                Zalo {siteInfo.zalo}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-7 py-6 text-center text-sm text-[#f7f0df]/80">
        © 2026 {siteInfo.brandName}. Bảo lưu mọi quyền.
      </div>
    </footer>
  )
}
