import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { services } from '@/constants/services'
import { cn } from '@/libs/utils'
import { servicePath } from '@/router/links'

export function ServiceGrid({ directory = false }: { directory?: boolean }) {
  return (
    <div className={cn(
      'grid content-start gap-x-6 md:grid-cols-2 xl:gap-x-12',
      directory ? 'mt-10 gap-y-10 sm:gap-y-12' : 'lg:grid-cols-3',
    )}
    >
      {services.map(({ audience, icon: Icon, name, slug, summary }) => (
        <Link
          className={cn(
            'group grid grid-cols-[auto_1fr_auto] content-start items-center gap-3 sm:gap-x-4 interactive:text-primary',
            !directory && 'home-service relative border-t border-border py-7 sm:py-8 motion-reduce:interactive:border-primary',
          )}
          key={slug}
          to={servicePath(slug)}
        >
          <Icon className="size-6 text-primary sm:size-7" />
          <h3 className="text-xl">{name}</h3>
          <p className={cn(
            'col-span-full text-[15px] sm:col-start-2',
            directory ? 'text-foreground' : 'lg:max-[1152px]:col-start-1',
          )}
          >
            {summary}
          </p>
          {directory && (
            <p className="col-span-full text-[15px] sm:col-start-2">
              适合
              {audience}
            </p>
          )}
          <ArrowUpRight
            className={cn(
              'col-start-3 row-start-1 text-muted-foreground transition-transform group-hover:text-primary',
              'group-focus-visible:text-primary',
              'motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5',
              'motion-safe:group-focus-visible:translate-x-0.5',
              'motion-safe:group-focus-visible:-translate-y-0.5',
            )}
            size={20}
          />
        </Link>
      ))}
    </div>
  )
}
