import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { guides } from '@/constants/guides'
import { cn } from '@/libs/utils'
import { guidePath, servicePath } from '@/router/links'
import { resolvePage } from '@/router/pages'

export function Guides() {
  return (
    <section
      aria-label="全部指南"
      className="base-container section-spacing"
    >
      {guides.map(guide => (
        <Link
          className={cn(
            'group grid grid-cols-[1fr_auto] items-start gap-x-3 gap-y-4 border-b border-border py-8',
            'first:border-t md:grid-cols-[1fr_3fr_auto] md:items-center md:gap-(--column-space) md:py-10',
            'interactive:text-primary',
          )}
          key={guide.slug}
          to={guidePath(guide.slug)}
        >
          <div className="flex gap-3 text-sm text-secondary-foreground max-md:col-span-full max-md:items-center md:flex-col md:gap-1.5">
            <span className="font-semibold text-primary md:text-base">{resolvePage(servicePath(guide.service)).name}</span>
            <time dateTime={guide.published}>{guide.published}</time>
          </div>
          <div>
            <h2 className="font-sans text-(length:--title-small) leading-normal font-semibold">{guide.name}</h2>
            <p className="mt-3 max-md:text-[15px]">{guide.summary}</p>
          </div>
          <ArrowUpRight
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 max-md:mt-1"
            size={24}
          />
        </Link>
      ))}
    </section>
  )
}
