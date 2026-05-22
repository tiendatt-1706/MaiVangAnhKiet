import { ClipboardCheck, CreditCard, MessageCircle, PackageCheck, Truck } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'

const steps = [
  { title: 'Tư vấn nhu cầu', icon: MessageCircle, text: 'Chọn dáng, kích thước, ngân sách và vị trí trưng cây.' },
  { title: 'Gửi video cây', icon: ClipboardCheck, text: 'Vườn quay chi tiết dáng, nụ, chậu và tình trạng thực tế.' },
  { title: 'Chốt cây', icon: CreditCard, text: 'Đặt cọc giữ cây, lên lịch lặt lá và dưỡng nụ đúng thời điểm.' },
  { title: 'Đóng gói', icon: PackageCheck, text: 'Cố định chậu, giữ tán và chống sốc cho cây trước vận chuyển.' },
  { title: 'Giao tận nơi', icon: Truck, text: 'Hỗ trợ chăm sóc sau giao để cây bung hoa đẹp dịp Tết.' },
]

export default function BuyingProcess() {
  return (
    <section id="process" className="bg-parchment py-16 lg:py-20">
      <div className="container-shell">
        <SectionHeading
          align="center"
          title="Quy Trình Mua Hàng Dễ Dàng"
          description="Từ chọn cây đến giao tận nơi, mọi bước đều được tư vấn rõ ràng."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <article key={step.title} className="relative rounded-xl bg-cream p-6 text-center shadow-sm">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-wood bg-white text-wood shadow-soft">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div className="mt-5 text-xs font-bold uppercase tracking-normal text-wood">
                  Bước {index + 1}
                </div>
                <h3 className="mt-2 font-display text-xl text-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{step.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
