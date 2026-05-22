export async function submitContact(payload) {
  // Sau này thay bằng POST /api/contact.
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        ok: true,
        message: 'Cảm ơn bạn. Vườn mai sẽ liên hệ tư vấn trong thời gian sớm nhất.',
        payload,
      })
    }, 700)
  })
}
