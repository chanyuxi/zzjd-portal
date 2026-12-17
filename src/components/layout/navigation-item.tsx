import type { navigation } from './navigation'

import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import { cn } from '@/libs/utils'

interface NavigationItemProps {
  item: typeof navigation[number]
  onClose: () => void
  onToggle: (button: HTMLButtonElement) => void
  open: boolean
  path: string
}

export default function NavigationItem({ item, onClose, onToggle, open, path }: NavigationItemProps) {
  const active = path === item.path
    || path.startsWith(`${item.path}/`)
    || item.links?.some(link => link.path === path)
  const triggerClass = cn(
    'flex min-w-11 items-center gap-1.5 rounded-none text-base font-normal',
    'max-lg:min-h-15 max-lg:w-full max-lg:justify-between lg:h-full lg:justify-center',
    'expanded:text-primary interactive:text-primary',
    active && 'font-semibold text-primary',
  )
  const menuId = `menu-${item.path.slice(1)}`

  return (
    <div
      className={cn(
        'relative max-lg:border-t max-lg:border-border lg:h-full',
        item.path === '/contact' && 'min-[360px]:hidden',
      )}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) onClose()
      }}
    >
      {item.links
        ? (
            <>
              <Button
                aria-controls={menuId}
                aria-current={active ? 'location' : undefined}
                aria-expanded={open}
                className={triggerClass}
                onClick={event => onToggle(event.currentTarget)}
                size="link"
                type="button"
                variant="bare"
              >
                {item.name}
                <ChevronDown
                  className={cn('transition-transform', open && 'rotate-180')}
                  size={16}
                />
              </Button>
              <div
                className={cn(
                  'animate-in bg-white text-[15px] font-medium fade-in slide-in-from-top-1 max-lg:py-2',
                  'lg:absolute lg:top-[calc(100%+0.5rem)] lg:-left-6',
                  'lg:max-h-[calc(100dvh-var(--header-height)-1.5rem)] lg:w-56 lg:overflow-y-auto',
                  'lg:rounded-panel lg:border lg:border-brand-dark/15 lg:p-2 lg:shadow-dropdown',
                )}
                hidden={!open}
                id={menuId}
              >
                {item.links.map(link => (
                  <Link
                    aria-current={link.path === path ? 'page' : undefined}
                    className={cn(
                      'flex min-h-12 items-center rounded-control px-4 lg:min-h-11',
                      'selected:bg-accent selected:font-semibold selected:text-primary',
                      'interactive:bg-accent interactive:text-primary',
                    )}
                    key={link.path}
                    to={link.path}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </>
          )
        : (
            <Link
              aria-current={path === item.path ? 'page' : undefined}
              className={triggerClass}
              to={item.path}
            >
              {item.name}
            </Link>
          )}
    </div>
  )
}
