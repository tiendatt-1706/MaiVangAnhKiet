import { Star } from 'lucide-react'
import { testimonials } from '../../data/testimonials'
import SectionHeading from '../ui/SectionHeading'

export default function Testimonials() {
  return (
    <section className="bg-cream py-16 lg:py-20">
      <div className="container-shell">
        <SectionHeading
          align="center"
          title="Khách Hàng Nói Gì Về Chúng Tôi"
          description="Sự tin tưởng của khách hàng là thước đo cho chất lượng từng gốc mai."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.id} className="rounded-xl border border-line/70 bg-white p-7 shadow-sm">
              <div className="flex gap-1 text-wood" aria-label={`${item.rating} sao`}>
                {Array.from({ length: item.rating }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-5 leading-8 text-muted">“{item.quote}”</p>
              <div className="mt-6 border-t border-line/60 pt-4">
                <h3 className="font-semibold text-ink">{item.name}</h3>
                <p className="text-sm text-muted">{item.location}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
