import { use, useLayoutEffect, useRef, useState } from 'react'
import Typed from 'typed.js'

import { cn } from '@/libs/utils'

import { HeroMotionContext } from './hero-motion'

import './headline.css'

const slogans = [
  { heading: '开公司、代记账，\n就找召之即到' },
  { heading: '广州企业\n一站式配套服务' },
]

export default function Headline() {
  const animate = use(HeroMotionContext)
  const text = useRef<HTMLSpanElement>(null)
  const [turn, setTurn] = useState(0)
  const heading = slogans[turn % slogans.length]!.heading
  const first = turn === 0

  useLayoutEffect(() => {
    const element = text.current!
    if (!animate) return

    element.textContent = ''
    const typed = new Typed(element, {
      autoInsertCss: false,
      backDelay: 7500,
      backSpeed: 16,
      contentType: 'null',
      onComplete() {
        setTurn(current => current + 1)
      },
      onStringTyped() {
        element.removeAttribute('data-typing')
      },
      preStringTyped() {
        element.setAttribute('data-typing', '')
      },
      showCursor: false,
      startDelay: first ? 450 : 0,
      // The empty string lets Typed.js finish erasing before the next turn.
      strings: [heading, ''],
      typeSpeed: 76,
    })
    return () => {
      typed.destroy()
      element.removeAttribute('data-typing')
      element.textContent = heading
    }
  }, [animate, first, heading])

  return (
    <h1
      aria-label={heading.replace('\n', '')}
      className={cn(
        'min-h-[2lh] text-[2.125rem] leading-heading whitespace-pre',
        'min-[352px]:text-[2.375rem] min-[384px]:text-[2.625rem]',
        'min-[416px]:text-[2.875rem] sm:text-[3.375rem] md:text-6xl lg:text-7xl',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(animate && 'hero-caret', first && 'hero-intro')}
        key={turn}
        ref={text}
      >
        {heading}
      </span>
    </h1>
  )
}
