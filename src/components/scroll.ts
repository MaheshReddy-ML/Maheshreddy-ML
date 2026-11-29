import type Lenis from 'lenis'

let instance: Lenis | null = null
export const setLenis = (l: Lenis | null) => {
  instance = l
}

/** Smooth-scroll through Lenis when it is running, otherwise fall back to native scrolling. */
export function scrollToTarget(target: number | HTMLElement, opts: { immediate?: boolean; offset?: number } = {}) {
  if (instance) {
    instance.scrollTo(target, { immediate: opts.immediate, force: true, offset: opts.offset ?? 0, duration: 1.3 })
    return
  }
  const top = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY + (opts.offset ?? 0)
  window.scrollTo({ top, behavior: opts.immediate ? 'auto' : 'smooth' })
}
