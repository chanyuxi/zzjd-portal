export function playOnceInView(threshold: number) {
  return (element: HTMLElement | null) => {
    if (!element || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry || entry.intersectionRatio < threshold) return
      observer.disconnect()
      element.dataset.homeMotion = 'play'
    }, { threshold })
    element.dataset.homeMotion = 'ready'
    observer.observe(element)
    return () => {
      observer.disconnect()
      delete element.dataset.homeMotion
    }
  }
}
