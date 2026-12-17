import { use, useLayoutEffect, useRef } from 'react'

import { HeroMotionContext } from './hero-motion'

const partners = 10000
const formatter = new Intl.NumberFormat('zh-CN')
const total = formatter.format(partners)

export default function PartnerCount() {
  const animate = use(HeroMotionContext)
  const number = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useLayoutEffect(() => {
    if (!animate || started.current) return
    const element = number.current!
    let frame: number
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      observer.disconnect()
      started.current = true
      const start = performance.now()
      function count(now: number) {
        const progress = Math.max(0, Math.min(1, (now - start) / 1450))
        const value = Math.floor(partners * (1 - (1 - progress) ** 3))
        element.textContent = formatter.format(value)
        if (progress < 1) frame = requestAnimationFrame(count)
      }
      frame = requestAnimationFrame(count)
    })
    element.textContent = '0'
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      element.textContent = total
    }
  }, [animate])

  return (
    <span className="inline-grid">
      <span className="col-start-1 row-start-1 opacity-0">{total + '+'}</span>
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1"
      >
        <span ref={number}>{total}</span>
        +
      </span>
    </span>
  )
}
