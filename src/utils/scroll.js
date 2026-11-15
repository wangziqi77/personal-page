const HEADER_OFFSET = 76
let cancelActiveScroll = null

function animateScrollTo(top) {
  cancelActiveScroll?.()

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const startTop = window.scrollY
  const distance = top - startTop
  if (reduceMotion || Math.abs(distance) < 2) {
    window.scrollTo({ top, behavior: 'auto' })
    return
  }

  const html = document.documentElement
  const previousScrollBehavior = html.style.scrollBehavior
  const duration = Math.min(420, Math.max(220, Math.abs(distance) * 0.08))
  const startTime = performance.now()
  let frame = null

  html.style.scrollBehavior = 'auto'

  const interruptEvents = ['wheel', 'touchstart', 'pointerdown', 'keydown']
  const finish = () => {
    if (frame !== null) window.cancelAnimationFrame(frame)
    interruptEvents.forEach(event => window.removeEventListener(event, stop))
    html.style.scrollBehavior = previousScrollBehavior
    cancelActiveScroll = null
  }
  const stop = () => finish()

  interruptEvents.forEach(event => window.addEventListener(event, stop, { passive: true }))

  const step = now => {
    const progress = Math.min(1, (now - startTime) / duration)
    const eased = 1 - Math.pow(1 - progress, 3)
    window.scrollTo(0, startTop + distance * eased)
    if (progress < 1) {
      frame = window.requestAnimationFrame(step)
    } else {
      finish()
    }
  }

  cancelActiveScroll = finish
  frame = window.requestAnimationFrame(step)
}

export function getSectionTop(id) {
  const element = document.getElementById(id)
  if (!element) return null
  return Math.max(0, element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET)
}

export function scrollToSection(id, behavior = 'smooth') {
  const top = getSectionTop(id)
  if (top === null) return false
  if (behavior === 'smooth') animateScrollTo(top)
  else window.scrollTo({ top, behavior })
  return true
}
