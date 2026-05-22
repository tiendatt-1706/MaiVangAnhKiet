import { Droplets, Leaf, Sun } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'

const guides = [
  {
    title: 'Ánh Sáng',
    icon: Sun,
    text: 'Cây cần đón nắng trực tiếp từ 6-8 tiếng mỗi ngày. Trong thời gian lặt lá chờ hoa nở, nên tránh nắng gắt buổi trưa để bảo vệ nụ non.',
  },
  {
    title: 'Tưới Nước',
    icon: Droplets,
    text: 'Tưới đẫm một lần mỗi ngày vào sáng sớm. Khi hoa đang nở, chỉ tưới nhẹ vào gốc, không phun trực tiếp lên cánh hoa.',
  },
  {
    title: 'Dinh Dưỡng',
    icon: Leaf,
    text: 'Ngừng bón phân trước ngày lặt lá khoảng 15 ngày. Sau Tết, cắt tỉa phục hồi và bổ sung phân hữu cơ để kích chồi non.',
  },
]

export default function CareGuideSection() {
  return (
    <section id="care" className="bg-white py-16 lg:py-20">
      <div className="container-shell">
        <SectionHeading
          align="center"
          title="Bí Quyết Chăm Sóc Sau Tết"
          description="Những nguyên tắc cơ bản giúp cây hồi sức và tiếp tục phát triển khỏe mạnh."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {guides.map((guide) => {
            const Icon = guide.icon
            return (
              <article key={guide.title} className="rounded-xl border border-line bg-cream p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blossom/20 text-wood">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-2xl text-ink">{guide.title}</h3>
                <p className="mt-4 leading-8 text-muted">{guide.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
