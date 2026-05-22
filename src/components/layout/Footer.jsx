import { MapPin, Phone, Sprout } from 'lucide-react'
import { siteInfo } from '../../data/siteInfo'
import { createZaloLink } from '../../utils/zaloLink'

export default function Footer() {
  return (
    <footer className="bg-[#333025] text-[#f7f0df]/70">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-[1.2fr_2fr] lg:py-20">
        <div>
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-md text-[#ffdea0] focus-ring"
          >
            <Sprout className="h-7 w-7" aria-hidden="true" />
            <span className="font-display text-3xl font-bold leading-tight">
              {siteInfo.brandName}
            </span>
          </a>
          <p className="mt-5 max-w-sm leading-7">
            Nghệ thuật bonsai cao cấp từ làng nghề truyền thống. Chuyên bán mai vàng Bình Định, mai Tết Bình Định tuyển chọn.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-normal text-[#ffdea0]">
              Điều hướng
            </h3>
            <ul className="mt-4 space-y-3">
              {siteInfo.navLinks.map((link) => (
                <li key={link.href}>
                  <a className="rounded transition hover:text-[#ffdea0] focus-ring" href={link.href}>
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
            <ul className="mt-4 space-y-3">
              <li>Chính sách bảo hành</li>
              <li>Hướng dẫn chăm sóc</li>
              <li>Vận chuyển hỏa tốc</li>
              <li>Hỗ trợ sau mua</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-normal text-[#ffdea0]">
              Liên hệ
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="flex gap-2">
                <Phone className="mt-1 h-4 w-4 shrink-0" />
                <a href={`tel:${siteInfo.phone}`} className="rounded transition hover:text-[#ffdea0] focus-ring">
                  {siteInfo.phone}
                </a>
              </li>
              <li className="flex gap-2">
                <MapPin className="mt-1 h-4 w-4 shrink-0" />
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
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm">
        © 2026 {siteInfo.brandName}. Bảo lưu mọi quyền.
      </div>
    </footer>
  )
}
