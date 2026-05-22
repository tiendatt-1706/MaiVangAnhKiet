import { CheckCircle2, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import { siteInfo } from '../../data/siteInfo'
import { submitContact } from '../../services/contactService'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'

const initialForm = {
  name: '',
  phone: '',
  need: '',
  budget: '',
  note: '',
}

export default function ContactSection() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
  }

  const validate = () => {
    const nextErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Vui lòng nhập họ tên.'
    if (!/^(0|\+84|84)\d{8,10}$/.test(form.phone.replace(/\s/g, ''))) {
      nextErrors.phone = 'Vui lòng nhập số điện thoại hợp lệ.'
    }
    if (!form.need) nextErrors.need = 'Vui lòng chọn nhu cầu.'

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    await submitContact(form)
    setStatus('success')
    setForm(initialForm)
  }

  return (
    <section id="contact" className="bg-parchment py-16 lg:py-20">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Liên hệ ngay"
            title="Lên Một Tết Vàng Nghĩa Nhân"
            description="Để lại thông tin, vườn mai sẽ tư vấn cây phù hợp không gian, ngân sách và thời điểm giao."
          />
          <div className="mt-8 space-y-4 rounded-2xl bg-white p-6 shadow-soft">
            <div className="flex gap-3">
              <Phone className="mt-1 h-5 w-5 text-wood" aria-hidden="true" />
              <div>
                <p className="font-semibold text-ink">Hotline/Zalo</p>
                <a href={`tel:${siteInfo.phone}`} className="text-muted transition hover:text-wood focus-ring rounded">
                  {siteInfo.phone}
                </a>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin className="mt-1 h-5 w-5 text-wood" aria-hidden="true" />
              <div>
                <p className="font-semibold text-ink">Vườn mai</p>
                <p className="text-muted">{siteInfo.address}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle2 className="mt-1 h-5 w-5 text-leaf" aria-hidden="true" />
              <p className="text-muted">Có hỗ trợ video cây thực tế trước khi chốt đơn.</p>
            </div>
          </div>
        </div>

        <form className="rounded-2xl bg-white p-5 shadow-soft sm:p-8" onSubmit={handleSubmit} noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Họ tên" error={errors.name}>
              <input
                value={form.name}
                onChange={(event) => updateField('name', event.target.value)}
                className="w-full rounded-xl border border-line bg-cream px-4 py-3 outline-none transition focus:border-wood"
                placeholder="Nguyễn Văn A"
              />
            </Field>
            <Field label="Số điện thoại" error={errors.phone}>
              <input
                value={form.phone}
                onChange={(event) => updateField('phone', event.target.value)}
                className="w-full rounded-xl border border-line bg-cream px-4 py-3 outline-none transition focus:border-wood"
                placeholder="0817007352"
                inputMode="tel"
              />
            </Field>
            <Field label="Nhu cầu chọn cây" error={errors.need}>
              <select
                value={form.need}
                onChange={(event) => updateField('need', event.target.value)}
                className="w-full rounded-xl border border-line bg-cream px-4 py-3 outline-none transition focus:border-wood"
              >
                <option value="">Chọn nhu cầu</option>
                <option>Mai bonsai</option>
                <option>Mai sân vườn</option>
                <option>Mai cổ thụ</option>
                <option>Mai mini</option>
                <option>Cần tư vấn thêm</option>
              </select>
            </Field>
            <Field label="Ngân sách">
              <select
                value={form.budget}
                onChange={(event) => updateField('budget', event.target.value)}
                className="w-full rounded-xl border border-line bg-cream px-4 py-3 outline-none transition focus:border-wood"
              >
                <option value="">Chọn ngân sách</option>
                <option>Dưới 5 triệu</option>
                <option>5 - 15 triệu</option>
                <option>15 - 30 triệu</option>
                <option>Trên 30 triệu</option>
              </select>
            </Field>
          </div>

          <Field label="Ghi chú" className="mt-5">
            <textarea
              value={form.note}
              onChange={(event) => updateField('note', event.target.value)}
              className="min-h-32 w-full resize-y rounded-xl border border-line bg-cream px-4 py-3 outline-none transition focus:border-wood"
              placeholder="Ví dụ: tôi cần cây cao khoảng 1.2m, giao trước 25 Tết..."
            />
          </Field>

          {status === 'success' ? (
            <div className="mt-5 rounded-xl border border-leaf/20 bg-leaf/10 p-4 text-sm font-semibold text-leaf">
              Cảm ơn bạn. Vườn mai sẽ liên hệ tư vấn trong thời gian sớm nhất.
            </div>
          ) : null}

          <Button type="submit" className="mt-6 w-full" size="lg" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Đang gửi...' : 'Gửi yêu cầu tư vấn'}
          </Button>
        </form>
      </div>
    </section>
  )
}

function Field({ label, error, children, className = '' }) {
  return (
    <label className={['block', className].join(' ')}>
      <span className="mb-2 block text-sm font-semibold text-ink">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-sm text-red-700">{error}</span> : null}
    </label>
  )
}
