import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/libs/utils'

import Brand from './brand'
import HeaderContact from './header-contact'
import { navigation } from './navigation'
import NavigationItem from './navigation-item'

export default function Header({ path }: { path: string }) {
  const [expanded, setExpanded] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const mobileToggle = useRef<HTMLButtonElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)

  function close() {
    setExpanded('')
    setMobileOpen(false)
  }

  useEffect(() => {
    if (!mobileOpen) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [mobileOpen])

  useEffect(() => {
    if (!mobileOpen && !expanded) return

    function dismiss(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) {
        close()
      }
    }
    const media = window.matchMedia('(min-width: 1024px)')
    media.addEventListener('change', close)
    document.addEventListener('pointerdown', dismiss)
    return () => {
      media.removeEventListener('change', close)
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [expanded, mobileOpen])

  return (
    <header
      className="sticky top-0 z-10 border-b border-border bg-white **:focus-visible:-outline-offset-2"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close()
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return
        if (expanded) {
          setExpanded('')
          trigger.current?.focus()
        }
        else if (mobileOpen) {
          close()
          mobileToggle.current?.focus()
        }
      }}
      ref={header}
    >
      <div className="base-container flex h-(--header-height) items-center justify-between gap-3 max-[360px]:gap-1 lg:gap-8">
        <Brand />
        <Button
          aria-controls="menu"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
          className="order-3 -mr-2.5 lg:hidden expanded:bg-accent expanded:text-primary"
          onClick={() => {
            setMobileOpen(!mobileOpen)
            setExpanded('')
          }}
          ref={mobileToggle}
          size="icon"
          type="button"
          variant="ghost"
        >
          {mobileOpen ? <X /> : <Menu />}
        </Button>
        <nav
          aria-label="主导航"
          className={cn(
            'max-lg:absolute max-lg:top-full max-lg:left-0 max-lg:max-h-[calc(100dvh-var(--header-height))]',
            'max-lg:w-full max-lg:overflow-auto max-lg:overscroll-contain',
            'max-lg:border-b max-lg:border-border max-lg:bg-white',
            'max-lg:px-5 max-lg:pb-5 max-lg:shadow-mobile-menu sm:max-lg:px-6',
            'lg:flex lg:h-full lg:items-center lg:gap-[clamp(26px,2.5vw,36px)]',
            !mobileOpen && 'max-lg:hidden',
          )}
          id="menu"
        >
          {navigation.map(item => (
            <NavigationItem
              item={item}
              key={item.path}
              onClose={() => setExpanded('')}
              onToggle={(button) => {
                trigger.current = button
                setExpanded(expanded === item.path ? '' : item.path)
              }}
              open={expanded === item.path}
              path={path}
            />
          ))}
        </nav>
        <HeaderContact path={path} />
      </div>
    </header>
  )
}
