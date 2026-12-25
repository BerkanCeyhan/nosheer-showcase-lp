// The Meta pixel is only loaded after the visitor has agreed.
const KEY = 'nosheer-meta-consent'
const PIXEL_ID = '1051645986298975'

export function readConsent() {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

export function saveConsent(value) {
  try {
    localStorage.setItem(KEY, value)
  } catch {
    // Storage blocked: the choice then only applies to this page view.
  }
}

export function loadPixel() {
  if (window.fbq) {
    window.fbq('consent', 'grant')
    return
  }
  const fbq = (window.fbq = window._fbq = function () {
    fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments)
  })
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.queue = []
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(script)
  fbq('init', PIXEL_ID)
  fbq('track', 'PageView')
  fbq('track', 'ViewContent', { content_name: 'Unterwäsche', content_type: 'product_group', currency: 'EUR', value: 17.9 })
}

export function revokePixel() {
  if (window.fbq) window.fbq('consent', 'revoke')
}

export function track(event, data) {
  if (readConsent() === 'granted' && window.fbq) window.fbq('track', event, data)
}
