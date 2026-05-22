import { Flower2, Gem, Ruler, ShieldCheck, Sprout, Sun } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'

const cards = [
  {
    title: 'Dáng Long là gì?',
    icon: Sprout,
    description:
      'Là dáng thế di sản truyền thống của Bình Định, mô phỏng hình ảnh rồng uốn lượn vươn lên, tượng trưng cho quyền uy và hưng thịnh.',
  },
  {
    title: 'Hoa Kép là gì?',
    icon: Gem,
    description:
      'Là những bông hoa có nhiều lớp cánh xếp chồng lên nhau, tạo vẻ đẹp đầy đặn, sung túc và rực rỡ trong ngày Tết.',
  },
  {
    title: 'Hoa Đơn là gì?',
    icon: Flower2,
    description:
      'Là dòng hoa truyền thống với 5-10 cánh, mang vẻ đẹp thanh tao, tinh tế và thuần khiết theo đúng nét xưa.',
  },
  {
    title: 'Dáng Trực là gì?',
    icon: Ruler,
    description:
      'Nội dung mẫu: dáng cây thẳng, khỏe và cân đối, phù hợp trưng bày trước hiên nhà, sảnh lớn hoặc không gian trang trọng.',
  },
  {
    title: 'Nụ Dày là gì?',
    icon: Sun,
    description:
      'Nội dung mẫu: cây có mật độ nụ phân bố đều trên tán, giúp hoa bung đẹp và tạo cảm giác sung túc trong những ngày đầu năm.',
  },
  {
    title: 'Cây Tuyển là gì?',
    icon: ShieldCheck,
    description:
      'Nội dung mẫu: cây được chọn theo dáng, gốc, tán, nụ và sức khỏe tổng thể để đảm bảo giá trị trưng Tết lâu dài.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="bg-parchment py-16 lg:py-20">
      <div className="container-shell">
        <SectionHeading
          align="center"
          title="Kiến Thức Mai Vàng"
          description="Tìm hiểu những nét đặc trưng tạo nên giá trị và vẻ đẹp của gốc mai vàng Bình Định."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <article
                key={card.title}
                className="rounded-xl border border-line bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-soft sm:p-10"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blossom/20 text-wood">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-7 font-display text-2xl text-ink">{card.title}</h3>
                <p className="mt-4 leading-8 text-muted">{card.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
