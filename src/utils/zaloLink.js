export function normalizeVietnamPhone(phone) {
  const digits = String(phone).replace(/\D/g, '')

  if (digits.startsWith('84')) return digits
  if (digits.startsWith('0')) return `84${digits.slice(1)}`

  return digits
}

export function createZaloLink(phone, message = '') {
  const normalizedPhone = normalizeVietnamPhone(phone)
  const baseUrl = `https://zalo.me/${normalizedPhone}`

  return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl
}
