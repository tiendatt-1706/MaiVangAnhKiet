import { CheckCircle2 } from 'lucide-react'
import { siteInfo } from '../../data/siteInfo'
import SectionHeading from '../ui/SectionHeading'

const bullets = [
  '100% cây nguyên bản từ An Nhơn, Bình Định',
  'Nuôi cấy và chăm sóc theo phương pháp hữu cơ',
  'Hỗ trợ kỹ thuật chăm sóc trọn đời',
]

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 lg:py-20">
      <div className="container-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="overflow-hidden rounded-[2rem] shadow-soft">
          <img
            src={siteInfo.heroImage}
            alt="Nghệ nhân chăm sóc vườn mai Bình Định"
            className="aspect-square w-full object-cover"
          />
        </div>

        <div>
          <SectionHeading title="Hành Trình Gìn Giữ Mộc Hoa Bình Định" />
          <div className="mt-6 space-y-5 text-base leading-8 text-muted">
            <p>
              Với hơn 10 năm kinh nghiệm gắn bó cùng mảnh đất An Nhơn, thủ phủ mai vàng của Việt Nam, chúng tôi tự hào mang đến những gốc mai mang đậm bản sắc văn hóa.
            </p>
            <p>
              Từ khâu chọn giống, uốn nắn dáng thế như Dáng Long, Dáng Trực, cho đến kỹ thuật chăm sóc nụ chi chít để nở đúng dịp Xuân về, tất cả đều tuân theo tiêu chuẩn “Chuẩn Dáng, Chuẩn Hoa” khắt khe nhất.
            </p>
          </div>
          <ul className="mt-8 space-y-4">
            {bullets.map((item) => (
              <li key={item} className="flex gap-3 text-ink">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
