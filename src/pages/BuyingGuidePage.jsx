import { useEffect } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ClipboardCheck,
  MessageCircle,
  PackageCheck,
  Phone,
  HelpCircle,
  ShoppingBag,
  Store,
  Truck,
  Users,
} from 'lucide-react'
import FloatingContactButtons from '../components/layout/FloatingContactButtons'
import Footer from '../components/layout/Footer'
import Header from '../components/layout/Header'
import Button from '../components/ui/Button'
import {
  buyingFaqs,
  buyingSteps,
  commitments,
  consultingPoints,
  wholesaleAudiences,
  wholesaleBenefits,
} from '../data/buyingGuide'
import { siteInfo } from '../data/siteInfo'
import { createZaloLink } from '../utils/zaloLink'

const stepIcons = [ShoppingBag, MessageCircle, ClipboardCheck, Truck]

function GuideSectionHeading({ label, title, description, align = 'left' }) {
  const isCenter = align === 'center'

  return (
    <div className={['max-w-4xl', isCenter ? 'mx-auto text-center' : ''].join(' ')}>
      <h2 className="font-display text-3xl font-bold leading-tight text-wood sm:text-4xl lg:text-5xl">
        {label}
      </h2>
      {title ? (
        <p className="mt-4 text-xl font-semibold leading-8 text-ink sm:text-2xl">
          {title}
        </p>
      ) : null}
      {description ? (
        <p className="mt-3 text-base leading-8 text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  )
}

export default function BuyingGuidePage() {
  useEffect(() => {
    document.title = 'Quy trình mua Mai Vàng Bình Định | Mai Vàng Bình Định'

    const metaDescription = document.querySelector('meta[name="description"]')
    metaDescription?.setAttribute(
      'content',
      'Quy trình mua Mai Vàng Bình Định: xem cây, liên hệ tư vấn, chốt cây, giữ chỗ, nhận cây tại vườn hoặc giao tận nơi.',
    )
  }, [])

  return (
    <>
      <Header />
      <main className="bg-cream">
        <section className="overflow-hidden bg-[linear-gradient(145deg,#fff9ec_0%,#f4eddd_100%)] py-16 lg:py-20">
          <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-normal text-wood">
                Quy trình và chính sách mua hàng
              </p>
              <h1 className="font-display text-4xl font-bold leading-tight text-leaf sm:text-5xl">
                Quy trình mua Mai Vàng Bình Định
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-muted sm:text-lg">
                Chúng tôi giúp bạn chọn được cây mai phù hợp với nhu cầu, ngân sách và không gian trưng bày. Từ lúc xem cây, tư vấn, giữ cây đến vận chuyển, mọi bước đều được hỗ trợ rõ ràng để bạn yên tâm khi mua mai.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button as="a" href="/cuahang" iconRight={ArrowRight} size="lg">
                  Xem cây đang bán
                </Button>
                <Button
                  as="a"
                  href={createZaloLink(siteInfo.zalo, 'Tôi muốn được tư vấn quy trình mua mai vàng Bình Định.')}
                  target="_blank"
                  rel="noreferrer"
                  icon={MessageCircle}
                  variant="secondary"
                  size="lg"
                >
                  Liên hệ tư vấn ngay
                </Button>
              </div>
            </div>

            <aside className="rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blossom/20 text-wood">
                <BadgeCheck className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="mt-6 font-display text-2xl font-bold text-ink">
                Hỗ trợ trước khi chốt cây
              </h2>
              <p className="mt-3 leading-7 text-muted">
                Bạn có thể yêu cầu thêm ảnh, video thực tế hoặc tư vấn theo ngân sách trước khi quyết định mua.
              </p>
              <div className="mt-6 grid gap-3">
                <a
                  href={`tel:${siteInfo.phone}`}
                  className="focus-ring flex items-center gap-3 rounded-xl border border-line bg-cream px-4 py-3 font-semibold text-wood transition hover:bg-parchment"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {siteInfo.phone}
                </a>
                <a
                  href={createZaloLink(siteInfo.zalo)}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring flex items-center gap-3 rounded-xl border border-line bg-cream px-4 py-3 font-semibold text-wood transition hover:bg-parchment"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Zalo {siteInfo.zalo}
                </a>
              </div>
            </aside>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="container-shell">
            <GuideSectionHeading
              align="center"
              label="Quy trình mua hàng"
              title="Mua mai đơn giản, rõ ràng và an tâm"
              description="Chỉ với vài bước đơn giản, bạn có thể chọn được cây mai vàng Bình Định ưng ý và được hỗ trợ tư vấn chi tiết trước khi quyết định mua."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-4">
              {buyingSteps.map((step, index) => {
                const Icon = stepIcons[index]

                return (
                  <article
                    key={step.title}
                    className="rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blossom/20 text-wood">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className="font-display text-4xl font-bold text-line">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-bold leading-snug text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm font-semibold leading-6 text-wood">
                      {step.summary}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-muted">{step.detail}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="bg-parchment py-16 lg:py-20">
          <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <GuideSectionHeading
              label="Tư vấn và giữ cây"
              title="Tư vấn rõ ràng trước khi mua"
              description="Mỗi cây mai có dáng, kích thước, tuổi cây và giá trị khác nhau. Chúng tôi khuyến khích khách hàng liên hệ trước khi mua để được tư vấn kỹ hơn."
            />

            <div className="rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8">
              <p className="leading-8 text-muted">
                Bạn có thể yêu cầu thêm hình ảnh, video thực tế hoặc thông tin chi tiết về cây trước khi quyết định. Chúng tôi sẽ tư vấn dựa trên nhu cầu thực tế của bạn, không cố gắng bán cây không phù hợp.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {consultingPoints.map((item) => (
                  <div key={item} className="flex gap-3 rounded-xl bg-cream p-4">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-leaf" aria-hidden="true" />
                    <span className="text-sm leading-6 text-muted">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="container-shell">
            <div className="overflow-hidden rounded-3xl bg-leaf text-white shadow-lift">
              <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_0.9fr] lg:p-12">
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 text-blossom">
                    <Users className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-bold leading-tight sm:text-4xl">
                    Bạn cần mua sỉ mai vàng? Liên hệ ngay để nhận giá tốt hơn
                  </h2>
                  <p className="mt-5 max-w-3xl leading-8 text-white/80">
                    Nếu bạn là nhà vườn, cửa hàng cây cảnh, đại lý hoa Tết hoặc khách hàng có nhu cầu mua số lượng lớn, hãy liên hệ trực tiếp với chúng tôi để được báo giá riêng. Giá mua sỉ sẽ khác so với giá bán lẻ tùy theo số lượng cây, kích thước, loại mai, thời điểm mua và phương án vận chuyển.
                  </p>
                  <p className="mt-4 max-w-3xl leading-8 text-white/80">
                    Chúng tôi hỗ trợ tư vấn nguồn mai phù hợp cho khách mua sỉ, từ mai mini, mai bonsai, mai chưng Tết đến mai sân vườn và mai dáng lớn.
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button
                      as="a"
                      href={createZaloLink(siteInfo.zalo, 'Tôi muốn nhận báo giá sỉ mai vàng Bình Định.')}
                      target="_blank"
                      rel="noreferrer"
                      icon={MessageCircle}
                      variant="light"
                    >
                      Liên hệ báo giá sỉ
                    </Button>
                    <Button
                      as="a"
                      href={createZaloLink(siteInfo.zalo, 'Tôi muốn trao đổi số lượng mua sỉ mai vàng.')}
                      target="_blank"
                      rel="noreferrer"
                      iconRight={ArrowRight}
                      className="border border-white/50 bg-transparent text-white hover:bg-white/10"
                    >
                      Nhắn Zalo để trao đổi số lượng
                    </Button>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/10 p-5 backdrop-blur sm:p-6">
                  <h3 className="font-display text-2xl font-bold text-blossom">
                    Lợi ích cho khách mua sỉ
                  </h3>
                  <div className="mt-5 grid gap-3">
                    {wholesaleBenefits.map((item) => (
                      <div key={item} className="flex gap-3 text-sm leading-6 text-white/85">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blossom" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-6 rounded-xl bg-black/15 p-4 text-sm leading-6 text-white/75">
                    Lưu ý: Giá sỉ không cố định cho tất cả sản phẩm. Vui lòng liên hệ trực tiếp để được tư vấn và báo giá chính xác theo số lượng, loại cây và thời điểm đặt mua.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-parchment py-16 lg:py-20">
          <div className="container-shell">
            <GuideSectionHeading
              align="center"
              label="Mua sỉ mai vàng"
              title="Những ai nên liên hệ mua sỉ?"
              description="Dịch vụ mua sỉ phù hợp với khách hàng cần nguồn mai số lượng lớn, ổn định và có tư vấn trước mùa cao điểm."
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {wholesaleAudiences.map((item) => (
                <div key={item} className="flex gap-3 rounded-xl border border-line bg-white p-5 shadow-sm">
                  <Store className="mt-1 h-5 w-5 shrink-0 text-wood" aria-hidden="true" />
                  <p className="leading-7 text-muted">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="container-shell">
            <GuideSectionHeading
              align="center"
              label="Cam kết mua hàng"
              title="Cam kết khi mua Mai Vàng Bình Định"
              description="Mọi thông tin về cây, giá bán và tình trạng sản phẩm sẽ được tư vấn rõ ràng trước khi chốt đơn."
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {commitments.map((item) => (
                <div key={item} className="rounded-xl border border-line bg-white p-5 shadow-sm">
                  <PackageCheck className="h-6 w-6 text-leaf" aria-hidden="true" />
                  <p className="mt-4 leading-7 text-muted">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-parchment py-16 lg:py-20">
          <div className="container-shell">
            <GuideSectionHeading
              align="center"
              label="Câu hỏi thường gặp"
              title="Giải đáp nhanh trước khi chọn cây"
              description="Những câu hỏi phổ biến khi khách hàng xem cây, giữ cây, mua sỉ hoặc cần vận chuyển mai vàng Bình Định."
            />

            <div className="buying-faq-list mx-auto mt-10 max-w-4xl">
              {buyingFaqs.map((faq, index) => (
                <details
                  key={faq.question}
                  className="buying-faq-item group"
                  open={index === 0}
                >
                  <summary className="buying-faq-summary">
                    <span className="buying-faq-question">
                      <HelpCircle className="buying-faq-icon" aria-hidden="true" />
                      <span>{faq.question}</span>
                    </span>
                    <span className="buying-faq-chevron" aria-hidden="true" />
                  </summary>
                  <p className="buying-faq-answer">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="container-shell">
            <div className="rounded-3xl border border-line bg-white p-7 text-center shadow-soft sm:p-10">
              <h2 className="font-display text-3xl font-bold text-wood">
                Cần tư vấn chọn cây hoặc nhận báo giá sỉ?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl leading-8 text-muted">
                Hãy gửi nhu cầu, ngân sách và số lượng cây mong muốn. Vườn sẽ hỗ trợ bạn chọn nhóm mai phù hợp và trao đổi phương án nhận cây rõ ràng.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Button as="a" href={`tel:${siteInfo.phone}`} icon={Phone} size="lg">
                  Gọi tư vấn ngay
                </Button>
                <Button
                  as="a"
                  href={createZaloLink(siteInfo.zalo, 'Tôi cần tư vấn mua mai vàng Bình Định.')}
                  target="_blank"
                  rel="noreferrer"
                  icon={MessageCircle}
                  variant="secondary"
                  size="lg"
                >
                  Nhắn Zalo ngay
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingContactButtons />
    </>
  )
}
